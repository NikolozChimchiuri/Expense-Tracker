import os
from functools import lru_cache
from typing import List


class Settings:
    APP_NAME: str = os.getenv("APP_NAME", "FinFlow Expense Tracker API")
    APP_VERSION: str = os.getenv("APP_VERSION", "2.0.0")
    ENV: str = os.getenv("ENV", "production")
    DEBUG: bool = os.getenv("DEBUG", "false").lower() == "true"

    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./expense_tracker.db")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "change-this-super-secret-key-in-production")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "10080"))

    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:5173")
    EXTRA_ORIGINS: str = os.getenv("EXTRA_ORIGINS", "")

    SENTRY_DSN: str = os.getenv("SENTRY_DSN", "")
    SENTRY_TRACES_RATE: float = float(os.getenv("SENTRY_TRACES_RATE", "0.2"))

    R2_ACCESS_KEY_ID: str = os.getenv("R2_ACCESS_KEY_ID", "")
    R2_SECRET_ACCESS_KEY: str = os.getenv("R2_SECRET_ACCESS_KEY", "")
    R2_ENDPOINT_URL: str = os.getenv("R2_ENDPOINT_URL", "")
    R2_BUCKET_NAME: str = os.getenv("R2_BUCKET_NAME", "")
    R2_PUBLIC_URL: str = os.getenv("R2_PUBLIC_URL", "")

    DEFAULT_CURRENCY: str = os.getenv("DEFAULT_CURRENCY", "GEL")
    MAX_EXPORT_ROWS: int = int(os.getenv("MAX_EXPORT_ROWS", "10000"))

    @property
    def normalized_database_url(self) -> str:
        url = self.DATABASE_URL
        if url.startswith("postgres://"):
            return url.replace("postgres://", "postgresql://", 1)
        return url

    @property
    def cors_origins(self) -> List[str]:
        origins = {
            self.FRONTEND_URL.rstrip("/"),
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        }
        if self.EXTRA_ORIGINS:
            for item in self.EXTRA_ORIGINS.split(","):
                cleaned = item.strip().rstrip("/")
                if cleaned:
                    origins.add(cleaned)
        return sorted(origins)

    @property
    def r2_enabled(self) -> bool:
        return all([
            self.R2_ACCESS_KEY_ID,
            self.R2_SECRET_ACCESS_KEY,
            self.R2_ENDPOINT_URL,
            self.R2_BUCKET_NAME,
        ])


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()