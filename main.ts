basic.showIcon(IconNames.Happy)
serial.redirectToUSB()
basic.forever(function () {
    serial.writeValue("digital signal", pins.digitalReadPin(DigitalPin.P1))
    basic.pause(300)
})
