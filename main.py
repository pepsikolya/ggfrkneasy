# Pocket Universe + Egg Catcher + Snake + Shooting Stars (P0) + Megalovania (P1) + Rickroll (P2) + Bad Apple (A+B)
# Paste into the MakeCode micro:bit Python tab

platno = [
    0, 0, 0, 0, 0,
    0, 0, 0, 0, 0,
    0, 0, 0, 0, 0,
    0, 0, 0, 0, 0,
    0, 0, 0, 0, 0
]

vlna = [15, 50, 120, 210, 255, 210, 120, 50]

# Pin 0: Shooting Stars (Bag Raiders) - exact 2-bar syncopated synth drop
stars_tony = [622, 622, 659, 494, 415, 622, 659, 494, 415]
stars_delky = [690, 230, 345, 345, 690, 230, 345, 345, 460]

# Pin 1: Megalovania (4-bar riff, 0 = rest)
mega_start = [294, 262, 247, 233]
mega_zbytek = [587, 440, 0, 415, 392, 349, 294, 349, 392]
mega_delky = [240, 240, 120, 240, 240, 240, 120, 120, 120]

# Pin 2: Never Gonna Give You Up chorus (0 = rest)
rick_tony = [
    440, 494, 587, 494, 740, 740, 659, 0,
    440, 494, 587, 494, 659, 659, 587, 554, 494, 0,
    440, 494, 587, 494, 587, 659, 554, 494, 440, 440, 659, 587, 0,
    440, 494, 587, 494, 740, 740, 659, 0,
    440, 494, 587, 494, 880, 554, 587, 554, 494, 0,
    440, 494, 587, 494, 587, 659, 554, 494, 440, 440, 659, 587
]
rick_delky = [
    130, 130, 130, 130, 360, 360, 560, 120,
    130, 130, 130, 130, 360, 360, 340, 130, 300, 120,
    130, 130, 130, 130, 400, 220, 340, 130, 260, 180, 380, 580, 120,
    130, 130, 130, 130, 360, 360, 560, 120,
    130, 130, 130, 130, 420, 220, 340, 130, 300, 120,
    130, 130, 130, 130, 400, 220, 340, 130, 260, 180, 380, 640
]

# Buttons A+B: Bad Apple!! main melody + chorus (E minor)
ba_tony = [
    330, 370, 392, 440, 494, 659, 587, 494, 330, 494, 440, 392, 370,
    330, 370, 392, 440, 494, 440, 392, 370, 330, 370, 392, 370, 330, 294, 370,
    330, 370, 392, 440, 494, 659, 587, 494, 330, 494, 440, 392, 370,
    330, 370, 392, 440, 494, 440, 392, 370, 392, 440, 494,
    587, 659, 494, 440, 494, 440, 494,
    587, 659, 494, 440, 494, 440, 494,
    440, 392, 370, 294, 330, 294, 330,
    370, 392, 440, 494, 330
]
ba_delky = [
    160, 160, 160, 160, 320, 160, 160, 320, 320, 160, 160, 160, 160,
    160, 160, 160, 160, 320, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160,
    160, 160, 160, 160, 320, 160, 160, 320, 320, 160, 160, 160, 160,
    160, 160, 160, 160, 320, 160, 160, 320, 320, 320, 320,
    160, 160, 160, 160, 320, 160, 160,
    160, 160, 160, 160, 320, 160, 160,
    160, 160, 160, 160, 320, 160, 160,
    160, 160, 160, 320, 440
]

# Bad Apple!! 5x5 black-and-white silhouette frames
ba_jablko = [
    0, 0, 1, 0, 0,
    0, 1, 1, 1, 0,
    1, 1, 1, 1, 1,
    1, 1, 1, 1, 1,
    0, 1, 1, 1, 0
]
ba_prechod1 = [
    1, 1, 1, 0, 0,
    1, 1, 0, 0, 0,
    1, 0, 0, 0, 0,
    0, 0, 0, 0, 0,
    0, 0, 0, 0, 0
]
ba_prechod2 = [
    1, 1, 1, 1, 1,
    1, 1, 1, 1, 0,
    1, 1, 1, 0, 0,
    1, 1, 0, 0, 0,
    1, 0, 0, 0, 0
]
ba_tanec1 = [
    0, 0, 1, 0, 0,
    1, 1, 1, 1, 0,
    0, 0, 1, 0, 1,
    0, 1, 1, 1, 0,
    0, 1, 0, 1, 0
]
ba_tanec2 = [
    0, 0, 1, 0, 0,
    0, 1, 1, 1, 1,
    1, 0, 1, 0, 0,
    0, 1, 1, 1, 0,
    1, 0, 0, 0, 1
]
ba_vir = [
    1, 1, 1, 0, 0,
    1, 0, 0, 0, 1,
    1, 0, 1, 0, 1,
    1, 0, 0, 0, 1,
    0, 0, 1, 1, 1
]

rezim = 0          # 0=Egg Catcher, 1=Fire, 2=Snake, 3=Aurora
zvuk = 0
pauza_displej = False
hraje_song = False
hraje_stars = False
zastavit_song = False
krok = 0

# Shooting Stars smooth animation state
st1_x = 4
st1_y = 0
st2_x = 2
st2_y = 0
stars_puls = 0

# Mode 1: Egg Catcher
bx = 2
ex = randint(0, 4)
ey = 0
egg_skore = 0
egg_start = input.running_time()

# Mode 3: Snake game (max length 15)
had_x = [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
had_y = [2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
had_delka = 3
jab_x = 4
jab_y = 0
skore = 0

# Mode 4: Aurora
aurora_posun = 8000

def nastav(x: number, y: number, jas: number):
    if x >= 0 and x <= 4 and y >= 0 and y <= 4:
        if jas > 255:
            jas = 255
        if jas < 0:
            jas = 0
        platno[y * 5 + x] = jas

def ztmav(kolik: number):
    for i in range(25):
        if platno[i] > kolik:
            platno[i] = platno[i] - kolik
        else:
            platno[i] = 0

def smaz_platno():
    for i in range(25):
        platno[i] = 0

def vykresli():
    for y in range(5):
        for x in range(5):
            led.plot_brightness(x, y, platno[y * 5 + x])

def reset_vejce():
    global bx, ex, ey, egg_skore, egg_start
    bx = 2
    ex = randint(0, 4)
    ey = 0
    egg_skore = 0
    egg_start = input.running_time()

def reset_hada():
    global had_delka, jab_x, jab_y, skore
    had_delka = 3
    had_x[0] = 2
    had_y[0] = 2
    had_x[1] = 1
    had_y[1] = 2
    had_x[2] = 0
    had_y[2] = 2
    jab_x = 4
    jab_y = 0
    skore = 0

def kresli_masku(maska: List[number], inverze: bool):
    for y in range(5):
        for x in range(5):
            v = maska[y * 5 + x]
            if inverze:
                v = 1 - v
            if v == 1:
                led.plot_brightness(x, y, 255)
            else:
                led.plot_brightness(x, y, 0)

def vykresli_bad_apple(faze: number):
    scena = (faze // 2) % 6
    inverze = (faze % 2) == 1
    if scena == 0:
        kresli_masku(ba_jablko, inverze)
    elif scena == 1:
        kresli_masku(ba_prechod1, inverze)
    elif scena == 2:
        kresli_masku(ba_prechod2, inverze)
    elif scena == 3:
        kresli_masku(ba_tanec1, inverze)
    elif scena == 4:
        kresli_masku(ba_tanec2, inverze)
    else:
        kresli_masku(ba_vir, inverze)

def vykresli_lebku(faze: number):
    basic.clear_screen()
    led.plot_brightness(1, 0, 160)
    led.plot_brightness(2, 0, 160)
    led.plot_brightness(3, 0, 160)
    led.plot_brightness(0, 1, 160)
    led.plot_brightness(2, 1, 160)
    led.plot_brightness(4, 1, 160)
    if faze % 2 == 0:
        led.plot_brightness(3, 1, 255)
    else:
        led.plot_brightness(3, 1, 40)
    led.plot_brightness(0, 2, 160)
    led.plot_brightness(1, 2, 160)
    led.plot_brightness(3, 2, 160)
    led.plot_brightness(4, 2, 160)
    led.plot_brightness(1, 3, 160)
    led.plot_brightness(2, 3, 160)
    led.plot_brightness(3, 3, 160)
    led.plot_brightness(1, 4, 140)
    led.plot_brightness(3, 4, 140)

def vykresli_rick(faze: number):
    basic.clear_screen()
    led.plot_brightness(2, 0, 255)
    led.plot_brightness(2, 1, 220)
    led.plot_brightness(2, 2, 220)
    if faze % 2 == 0:
        led.plot_brightness(0, 0, 180)
        led.plot_brightness(1, 1, 220)
        led.plot_brightness(3, 2, 200)
        led.plot_brightness(1, 3, 200)
        led.plot_brightness(1, 4, 180)
        led.plot_brightness(3, 3, 200)
        led.plot_brightness(4, 4, 180)
    else:
        led.plot_brightness(4, 0, 180)
        led.plot_brightness(3, 1, 220)
        led.plot_brightness(1, 2, 200)
        led.plot_brightness(1, 3, 200)
        led.plot_brightness(0, 4, 180)
        led.plot_brightness(3, 3, 200)
        led.plot_brightness(3, 4, 180)

# Main animation loop
def animace():
    global krok, zvuk, bx, ex, ey, egg_skore, had_delka, jab_x, jab_y, skore, aurora_posun, pauza_displej
    global st1_x, st1_y, st2_x, st2_y, stars_puls

    # Smooth warp-speed animation while Shooting Stars is playing
    if hraje_stars:
        krok += 1
        ztmav(75)
        # Two diagonal shooting stars streaking across space with fading trails
        st1_x -= 1
        st1_y += 1
        if st1_x < 0 or st1_y > 4:
            if randint(0, 1) == 0:
                st1_x = randint(1, 4)
                st1_y = 0
            else:
                st1_x = 4
                st1_y = randint(0, 3)
        st2_x -= 1
        st2_y += 1
        if st2_x < 0 or st2_y > 4:
            if randint(0, 1) == 0:
                st2_x = randint(1, 4)
                st2_y = 0
            else:
                st2_x = 4
                st2_y = randint(0, 3)
        nastav(st1_x, st1_y, 200)
        nastav(st2_x, st2_y, 170)

        # Beat pulse in the corners whenever a synth note hits
        if stars_puls > 0:
            nastav(0, 0, 140)
            nastav(4, 0, 140)
            nastav(0, 4, 140)
            nastav(4, 4, 140)
            stars_puls = 0

        # Tumbling meme traveler spinning smoothly in the center
        rot = (krok // 2) % 4
        nastav(2, 2, 255)
        if rot == 0:
            nastav(2, 1, 255)
            nastav(2, 3, 220)
            nastav(1, 1, 150)
        elif rot == 1:
            nastav(3, 1, 255)
            nastav(1, 3, 220)
            nastav(3, 2, 150)
        elif rot == 2:
            nastav(3, 2, 255)
            nastav(1, 2, 220)
            nastav(3, 3, 150)
        else:
            nastav(1, 1, 255)
            nastav(3, 3, 220)
            nastav(1, 2, 150)
        vykresli()
        basic.pause(70)
        return

    if pauza_displej or hraje_song:
        basic.pause(50)
        return

    krok += 1

    # MODE 1 (rezim 0): Egg Catcher (speeds up every 5 seconds)
    if rezim == 0:
        ztmav(95)
        if krok % 2 == 0:
            nx = input.acceleration(Dimension.X)
            if nx > 200 and bx < 4:
                bx += 1
            elif nx < -200 and bx > 0:
                bx -= 1
        if ey == 4 and ex == bx:
            egg_skore += 1
            zvuk = 1
            nastav(bx, 3, 180)
            ey = 0
            ex = randint(0, 4)
        else:
            ubehlo = (input.running_time() - egg_start) // 5000
            rychlost = 7 - ubehlo
            if rychlost < 2:
                rychlost = 2
            if krok % rychlost == 0:
                ey += 1
                if ey == 4 and ex == bx:
                    egg_skore += 1
                    zvuk = 1
                    nastav(bx, 3, 180)
                    ey = 0
                    ex = randint(0, 4)
                elif ey > 4:
                    pauza_displej = True
                    zvuk = 7
                    basic.show_icon(IconNames.SAD)
                    basic.pause(450)
                    basic.show_number(egg_skore, 80)
                    basic.pause(350)
                    reset_vejce()
                    smaz_platno()
                    pauza_displej = False
                    return
        nastav(ex, ey, 220)
        nastav(bx, 4, 255)
        vykresli()
        basic.pause(70)

    # MODE 2 (rezim 1): Magic Fire with Wind
    elif rezim == 1:
        naklon = input.acceleration(Dimension.X)
        vitr = 0
        if naklon > 280:
            vitr = -1
        elif naklon < -280:
            vitr = 1
        for y in range(4):
            for x in range(5):
                zdroj_x = x + vitr
                if zdroj_x < 0:
                    zdroj_x = 0
                if zdroj_x > 4:
                    zdroj_x = 4
                teplo = platno[(y + 1) * 5 + zdroj_x] - randint(40, 85)
                nastav(x, y, teplo)
        for x in range(5):
            nastav(x, 4, randint(170, 255))
        vykresli()
        basic.pause(85)

    # MODE 3 (rezim 2): Snake
    elif rezim == 2:
        if krok % 2 == 0:
            nx = input.acceleration(Dimension.X)
            ny = input.acceleration(Dimension.Y)
            novy_x = had_x[0]
            novy_y = had_y[0]
            abs_x = nx
            if abs_x < 0:
                abs_x = -abs_x
            abs_y = ny
            if abs_y < 0:
                abs_y = -abs_y
            if abs_x > abs_y and abs_x > 220:
                if nx > 0 and novy_x < 4:
                    novy_x += 1
                elif nx < 0 and novy_x > 0:
                    novy_x -= 1
            elif abs_y > 220:
                if ny > 0 and novy_y < 4:
                    novy_y += 1
                elif ny < 0 and novy_y > 0:
                    novy_y -= 1

            if (novy_x != had_x[0] or novy_y != had_y[0]) and not (novy_x == had_x[1] and novy_y == had_y[1]):
                naraz = False
                for i in range(1, had_delka - 1):
                    if had_x[i] == novy_x and had_y[i] == novy_y:
                        naraz = True
                if naraz:
                    pauza_displej = True
                    zvuk = 7
                    basic.show_icon(IconNames.SKULL)
                    basic.pause(450)
                    basic.show_number(skore, 80)
                    basic.pause(350)
                    reset_hada()
                    smaz_platno()
                    pauza_displej = False
                    return
                i = had_delka - 1
                while i > 0:
                    had_x[i] = had_x[i - 1]
                    had_y[i] = had_y[i - 1]
                    i -= 1
                had_x[0] = novy_x
                had_y[0] = novy_y
                if had_x[0] == jab_x and had_y[0] == jab_y:
                    skore += 1
                    zvuk = 3
                    if had_delka < 15:
                        had_x[had_delka] = had_x[had_delka - 1]
                        had_y[had_delka] = had_y[had_delka - 1]
                        had_delka += 1
                    jab_x = randint(0, 4)
                    jab_y = randint(0, 4)
                    if jab_x == had_x[0] and jab_y == had_y[0]:
                        jab_x = (had_x[0] + 2) % 5

        smaz_platno()
        nastav(jab_x, jab_y, vlna[(krok * 2) % 8])
        for i in range(had_delka):
            jas = 255 - (i * 15)
            if jas < 55:
                jas = 55
            nastav(had_x[i], had_y[i], jas)
        vykresli()
        basic.pause(85)

    # MODE 4 (rezim 3): Aurora Borealis
    elif rezim == 3:
        naklon = input.acceleration(Dimension.X)
        if naklon < -250:
            aurora_posun -= 1
        else:
            aurora_posun += 1
        for y in range(5):
            for x in range(5):
                idx = (x + y + aurora_posun) % 8
                nastav(x, y, vlna[idx])
        vykresli()
        if naklon > 400 or naklon < -400:
            basic.pause(60)
        else:
            basic.pause(130)

basic.forever(animace)

# Background sound effects loop
def zvuky():
    global zvuk
    if zvuk == 0 or hraje_song:
        basic.pause(30)
        return

    efekt = zvuk
    zvuk = 0

    if efekt == 1:
        music.play_tone(587, 45)
        music.play_tone(880, 65)
    elif efekt == 3:
        music.play_tone(523, 45)
        music.play_tone(659, 45)
        music.play_tone(784, 55)
        music.play_tone(1046, 75)
    elif efekt == 4:
        music.play_tone(440, 45)
        music.play_tone(587, 65)
    elif efekt == 5:
        music.play_tone(740, 40)
        music.play_tone(988, 60)
    elif efekt == 7:
        music.play_tone(392, 120)
        music.play_tone(330, 120)
        music.play_tone(262, 240)

basic.forever(zvuky)

# Pin 0: Shooting Stars (Bag Raiders)
def on_pin_pressed_p0():
    global hraje_song, hraje_stars, zastavit_song, stars_puls
    if hraje_song:
        return
    hraje_song = True
    zastavit_song = False
    smaz_platno()
    hraje_stars = True
    for r in range(4):
        for i in range(len(stars_tony)):
            if zastavit_song:
                break
            stars_puls = 1
            music.play_tone(stars_tony[i], stars_delky[i] - 20)
            basic.pause(20)
        if zastavit_song:
            break
    hraje_stars = False
    basic.pause(80)
    smaz_platno()
    basic.clear_screen()
    hraje_song = False
input.on_pin_pressed(TouchPin.P0, on_pin_pressed_p0)

# Pin 1: Megalovania
def on_pin_pressed_p1():
    global hraje_song, zastavit_song
    if hraje_song:
        return
    hraje_song = True
    zastavit_song = False
    basic.pause(60)
    faze = 0
    for b in range(len(mega_start)):
        if zastavit_song:
            break
        for h in range(2):
            if zastavit_song:
                break
            vykresli_lebku(faze)
            faze += 1
            music.play_tone(mega_start[b], 95)
            basic.pause(25)
        for i in range(len(mega_zbytek)):
            if zastavit_song:
                break
            vykresli_lebku(faze)
            faze += 1
            if mega_zbytek[i] == 0:
                basic.pause(mega_delky[i])
            else:
                music.play_tone(mega_zbytek[i], mega_delky[i] - 25)
                basic.pause(25)
    basic.clear_screen()
    hraje_song = False
input.on_pin_pressed(TouchPin.P1, on_pin_pressed_p1)

# Pin 2: Rickroll (Never Gonna Give You Up)
def on_pin_pressed_p2():
    global hraje_song, zastavit_song
    if hraje_song:
        return
    hraje_song = True
    zastavit_song = False
    basic.pause(60)
    for i in range(len(rick_tony)):
        if zastavit_song:
            break
        vykresli_rick(i)
        if rick_tony[i] == 0:
            basic.pause(rick_delky[i])
        else:
            music.play_tone(rick_tony[i], rick_delky[i] - 20)
            basic.pause(20)
    basic.clear_screen()
    hraje_song = False
input.on_pin_pressed(TouchPin.P2, on_pin_pressed_p2)

# Buttons A+B: Bad Apple!! on LEDs and sound
def on_button_pressed_ab():
    global hraje_song, zastavit_song
    if hraje_song:
        return
    hraje_song = True
    zastavit_song = False
    basic.pause(60)
    for i in range(len(ba_tony)):
        if zastavit_song:
            break
        vykresli_bad_apple(i)
        music.play_tone(ba_tony[i], ba_delky[i] - 20)
        basic.pause(20)
    basic.clear_screen()
    hraje_song = False
input.on_button_pressed(Button.AB, on_button_pressed_ab)

# Button A: switch between the 4 modes
def on_button_pressed_a():
    global rezim, pauza_displej, zvuk
    if hraje_song:
        return
    pauza_displej = True
    rezim = (rezim + 1) % 4
    zvuk = 4
    smaz_platno()
    if rezim == 0:
        reset_vejce()
    elif rezim == 2:
        reset_hada()
    basic.show_number(rezim + 1, 70)
    basic.pause(200)
    pauza_displej = False
input.on_button_pressed(Button.A, on_button_pressed_a)

# Button B: mode action (or stop song early)
def on_button_pressed_b():
    global pauza_displej, zvuk, zastavit_song
    if hraje_song:
        zastavit_song = True
        return
    if rezim == 0:
        pauza_displej = True
        basic.show_number(egg_skore, 80)
        basic.pause(300)
        pauza_displej = False
    elif rezim == 1:
        for i in range(6):
            nastav(randint(0, 4), randint(0, 2), 255)
        zvuk = 5
    elif rezim == 2:
        pauza_displej = True
        basic.show_number(skore, 80)
        basic.pause(300)
        pauza_displej = False
    elif rezim == 3:
        for i in range(25):
            platno[i] = 255
        vykresli()
        zvuk = 5
input.on_button_pressed(Button.B, on_button_pressed_b)

# Shake: sparks or aurora flash
def on_gesture_shake():
    global zvuk
    if hraje_song:
        return
    if rezim == 1 or rezim == 3:
        for i in range(8):
            nastav(randint(0, 4), randint(0, 4), 255)
        zvuk = 5
input.on_gesture(Gesture.SHAKE, on_gesture_shake)