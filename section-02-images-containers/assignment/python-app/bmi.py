print('(1) Метричні одиниці (м, кг) чи (2) неметричні (фути, дюйми, фунти)?')
choice = input('Оберіть одиниці: ')

validChoice = False

if choice == '1' or choice == '2':
    validChoice = True
else:
    print('Некоректний вибір!')

while validChoice:
    if choice == '1':
        h = float(input('Ваш зріст (м): '))
        w = float(input('Ваша вага (кг): '))
        bmi = w / (h * h)
    else:
        ft = float(input('Ваш зріст — фути: '))
        inch = float(input('Ваш зріст — дюйми: '))
        lb = float(input('Ваша вага (фунти): '))
        h = (ft * 12 + inch) * 0.0254
        w = lb * 0.453592
        bmi = w / (h * h)

    print('Ваш індекс маси тіла: ' + str(round(bmi, 1)))
    break
