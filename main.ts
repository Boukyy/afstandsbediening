radio.setGroup(15)
let opdracht = "stop"
let vorige = ""
basic.showIcon(IconNames.Happy)
basic.forever(function () {
    opdracht = "stop"
    if (input.buttonIsPressed(Button.A)) {
        opdracht = "vooruit"
    } else if (input.buttonIsPressed(Button.B)) {
        opdracht = "achteruit"
    }
    if (input.rotation(Rotation.Roll) < -30) {
        opdracht = "links"
    } else if (input.rotation(Rotation.Roll) > 30) {
        opdracht = "rechts"
    }
    radio.sendString(opdracht)
    if (opdracht != vorige) {
        vorige = opdracht
        if (opdracht == "vooruit") {
            images.arrowImage(ArrowNames.North).showImage(0, 0)
        } else if (opdracht == "achteruit") {
            images.arrowImage(ArrowNames.South).showImage(0, 0)
        } else if (opdracht == "links") {
            images.arrowImage(ArrowNames.West).showImage(0, 0)
        } else if (opdracht == "rechts") {
            images.arrowImage(ArrowNames.East).showImage(0, 0)
        } else {
            images.iconImage(IconNames.Happy).showImage(0, 0)
        }
    }
    basic.pause(100)
})
