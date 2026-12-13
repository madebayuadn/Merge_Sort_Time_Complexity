"""Implementasi Merge Sort Rekursif (Top-Down) dan Iteratif (Bottom-Up)."""

from typing import Any, Callable


def merge(
    arr: list[dict[str, Any]],
    left: int,
    mid: int,
    right: int,
    key_fn: Callable[[dict[str, Any]], float],
    descending: bool = False,
) -> None:
    """Menggabungkan dua sub-array terurut arr[left..mid] dan arr[mid+1..right] secara stabil."""
    n_left = mid - left + 1
    n_right = right - mid

    left_sub = arr[left : left + n_left]
    right_sub = arr[mid + 1 : mid + 1 + n_right]

    i = 0
    j = 0
    k = left

    if descending:
        while i < n_left and j < n_right:
            if key_fn(left_sub[i]) >= key_fn(right_sub[j]):
                arr[k] = left_sub[i]
                i += 1
            else:
                arr[k] = right_sub[j]
                j += 1
            k += 1
    else:
        while i < n_left and j < n_right:
            if key_fn(left_sub[i]) <= key_fn(right_sub[j]):
                arr[k] = left_sub[i]
                i += 1
            else:
                arr[k] = right_sub[j]
                j += 1
            k += 1

    while i < n_left:
        arr[k] = left_sub[i]
        i += 1
        k += 1

    while j < n_right:
        arr[k] = right_sub[j]
        j += 1
        k += 1


def merge_sort_recursive(
    arr: list[dict[str, Any]],
    left: int,
    right: int,
    key_fn: Callable[[dict[str, Any]], float],
    descending: bool = False,
) -> None:
    """Merge Sort Rekursif (Top-Down) berbasis batas indeks left..right."""
    if left < right:
        mid = (left + right) // 2
        merge_sort_recursive(arr, left, mid, key_fn, descending)
        merge_sort_recursive(arr, mid + 1, right, key_fn, descending)
        merge(arr, left, mid, right, key_fn, descending)


def merge_sort_iterative(
    arr: list[dict[str, Any]],
    n: int,
    key_fn: Callable[[dict[str, Any]], float],
    descending: bool = False,
) -> None:
    """Merge Sort Iteratif (Bottom-Up) dengan ukuran sub-array berlipat dua."""
    sub_size = 1
    while sub_size < n:
        left = 0
        while left < n - sub_size:
            mid = left + sub_size - 1
            right = min(left + 2 * sub_size - 1, n - 1)
            merge(arr, left, mid, right, key_fn, descending)
            left += 2 * sub_size
        sub_size *= 2
