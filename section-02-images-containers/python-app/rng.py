from random import randint

min_number = int(input('Введіть мінімальне число: '))
max_number = int(input('Введіть максимальне число: '))

if (max_number < min_number):
    print('Некоректні дані — завершую роботу...')
else:
    rnd_number = randint(min_number, max_number)
    print(rnd_number)
