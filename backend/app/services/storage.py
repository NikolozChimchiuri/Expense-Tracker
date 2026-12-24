import uuid
from typing import Optional
import boto3
from botocore.exceptions import BotoCoreError, ClientError
from fastapi import HTTPException, UploadFile
from ..config import settings

ALLOWED_CONTENT_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
    "text/csv",
}
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024


class R2StorageService:
    def __init__(self) -> None:
        self._client = None

    @property
    def client(self):
        if self._client is None:
            if not settings.r2_enabled:
                raise HTTPException(
                    status_code=503,
                    detail="Cloudflare R2 საცავი არ არის კონფიგურირებული",
                )
            self._client = boto3.client(
                "s3",
                endpoint_url=settings.R2_ENDPOINT_URL,
                aws_access_key_id=settings.R2_ACCESS_KEY_ID,
                aws_secret_access_key=settings.R2_SECRET_ACCESS_KEY,
                region_name="auto",
            )
        return self._client

    def upload_file(self, file: UploadFile, folder: str = "receipts") -> str:
        if file.content_type not in ALLOWED_CONTENT_TYPES:
            raise HTTPException(
                status_code=400,
                detail="დაშვებულია მხოლოდ JPG, PNG, WEBP, PDF და CSV ფაილები",
            )

        content = file.file.read()
        if len(content) > MAX_FILE_SIZE_BYTES:
            raise HTTPException(
                status_code=400,
                detail="ფაილის ზომა არ უნდა აღემატებოდეს 5MB-ს",
            )

        ext = (file.filename or "file").split(".")[-1].lower()
        key = f"{folder}/{uuid.uuid4().hex}.{ext}"

        try:
            self.client.put_object(
                Bucket=settings.R2_BUCKET_NAME,
                Key=key,
                Body=content,
                ContentType=file.content_type,
            )
        except (BotoCoreError, ClientError) as exc:
            raise HTTPException(
                status_code=502,
                detail="ფაილის ატვირთვა ვერ მოხერხდა",
            ) from exc

        if settings.R2_PUBLIC_URL:
            return f"{settings.R2_PUBLIC_URL.rstrip('/')}/{key}"
        return f"{settings.R2_ENDPOINT_URL.rstrip('/')}/{settings.R2_BUCKET_NAME}/{key}"

    def delete_by_key(self, key: str) -> Optional[bool]:
        if not settings.r2_enabled:
            return False
        try:
            self.client.delete_object(Bucket=settings.R2_BUCKET_NAME, Key=key)
            return True
        except (BotoCoreError, ClientError):
            return False


storage_service = R2StorageService()