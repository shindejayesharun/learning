# def reverse(s):
#     for i in range(len(s)- 1, -1, -1):
#         print(f"Yielding character at index {i}: {s[i]}")
#         yield s[i]

def reverse_with_for(s):
    reverted_string = ''
    for char in s:
        reverted_string = char + reverted_string
    return reverted_string

def reverse_with_while(s):
    reverted_string = ''
    index = len(s) - 1
    while index >= 0:
        reverted_string += s[index]
        index -= 1
    return reverted_string


s = "Hello, World!"
# reversed_string = ''.join(reverse(s))
# reversed_string = reverse_with_for(s)
reversed_string = reverse_with_while(s)
print(reversed_string) 
