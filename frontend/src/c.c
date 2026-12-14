#include <stdio.h>

// ფუნქცია მასივის ელემენტების შესაბრუნებლად
void reverseArray(int arr[], int size) {
    int start = 0;
    int end = size - 1;
    
    while (start < end) {
        // ელემენტების ადგილების შეცვლა (Swap)
        int temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;
        
        start++;
        end--;
    }
}

// ფუნქცია მასივის გამოსატანად
void printArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int numbers[] = {10, 20, 30, 40, 50, 60};
    int size = sizeof(numbers) / sizeof(numbers[0]);
    
    printf("საწყისი მასივი:\n");
    printArray(numbers, size);
    
    reverseArray(numbers, size);
    
    printf("შებრუნებული მასივი:\n");
    printArray(numbers, size);
    
    return 0;
}