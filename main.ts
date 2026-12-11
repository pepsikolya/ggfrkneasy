//  Pocket Universe + Egg Catcher + Snake + Shooting Stars (P0) + Megalovania (P1) + Rickroll (P2) + Bad Apple (A+B)
//  Paste into the MakeCode micro:bit Python tab
let platno = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let vlna = [15, 50, 120, 210, 255, 210, 120, 50]
//  Pin 0: Shooting Stars (Bag Raiders) - exact 2-bar syncopated synth drop
let stars_tony = [622, 622, 659, 494, 415, 622, 659, 494, 415]
let stars_delky = [690, 230, 345, 345, 690, 230, 345, 345, 460]
//  Pin 1: Megalovania (4-bar riff, 0 = rest)
let mega_start = [294, 262, 247, 233]
let mega_zbytek = [587, 440, 0, 415, 392, 349, 294, 349, 392]
let mega_delky = [240, 240, 120, 240, 240, 240, 120, 120, 120]
//  Pin 2: Never Gonna Give You Up chorus (0 = rest)
let rick_tony = [440, 494, 587, 494, 740, 740, 659, 0, 440, 494, 587, 494, 659, 659, 587, 554, 494, 0, 440, 494, 587, 494, 587, 659, 554, 494, 440, 440, 659, 587, 0, 440, 494, 587, 494, 740, 740, 659, 0, 440, 494, 587, 494, 880, 554, 587, 554, 494, 0, 440, 494, 587, 494, 587, 659, 554, 494, 440, 440, 659, 587]
let rick_delky = [130, 130, 130, 130, 360, 360, 560, 120, 130, 130, 130, 130, 360, 360, 340, 130, 300, 120, 130, 130, 130, 130, 400, 220, 340, 130, 260, 180, 380, 580, 120, 130, 130, 130, 130, 360, 360, 560, 120, 130, 130, 130, 130, 420, 220, 340, 130, 300, 120, 130, 130, 130, 130, 400, 220, 340, 130, 260, 180, 380, 640]
//  Buttons A+B: Bad Apple!! main melody + chorus (E minor)
let ba_tony = [330, 370, 392, 440, 494, 659, 587, 494, 330, 494, 440, 392, 370, 330, 370, 392, 440, 494, 440, 392, 370, 330, 370, 392, 370, 330, 294, 370, 330, 370, 392, 440, 494, 659, 587, 494, 330, 494, 440, 392, 370, 330, 370, 392, 440, 494, 440, 392, 370, 392, 440, 494, 587, 659, 494, 440, 494, 440, 494, 587, 659, 494, 440, 494, 440, 494, 440, 392, 370, 294, 330, 294, 330, 370, 392, 440, 494, 330]
let ba_delky = [160, 160, 160, 160, 320, 160, 160, 320, 320, 160, 160, 160, 160, 160, 160, 160, 160, 320, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160, 160, 320, 160, 160, 320, 320, 160, 160, 160, 160, 160, 160, 160, 160, 320, 160, 160, 320, 320, 320, 320, 160, 160, 160, 160, 320, 160, 160, 160, 160, 160, 160, 320, 160, 160, 160, 160, 160, 160, 320, 160, 160, 160, 160, 160, 320, 440]
//  Bad Apple!! 5x5 black-and-white silhouette frames
let ba_jablko = [0, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0]
let ba_prechod1 = [1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let ba_prechod2 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0]
let ba_tanec1 = [0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0]
let ba_tanec2 = [0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1]
let ba_vir = [1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1]
let rezim = 0
//  0=Egg Catcher, 1=Fire, 2=Snake, 3=Aurora
let zvuk = 0
let pauza_displej = false
let hraje_song = false
let hraje_stars = false
let zastavit_song = false
let krok = 0
//  Shooting Stars smooth animation state
let st1_x = 4
let st1_y = 0
let st2_x = 2
let st2_y = 0
let stars_puls = 0
//  Mode 1: Egg Catcher
let bx = 2
let ex = randint(0, 4)
let ey = 0
let egg_skore = 0
let egg_start = input.runningTime()
//  Mode 3: Snake game (max length 15)
let had_x = [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let had_y = [2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let had_delka = 3
let jab_x = 4
let jab_y = 0
let skore = 0
//  Mode 4: Aurora
let aurora_posun = 8000
function nastav(x: number, y: number, jas: number) {
    if (x >= 0 && x <= 4 && y >= 0 && y <= 4) {
        if (jas > 255) {
            jas = 255
        }
        
        if (jas < 0) {
            jas = 0
        }
        
        platno[y * 5 + x] = jas
    }
    
}

function ztmav(kolik: number) {
    for (let i = 0; i < 25; i++) {
        if (platno[i] > kolik) {
            platno[i] = platno[i] - kolik
        } else {
            platno[i] = 0
        }
        
    }
}

function smaz_platno() {
    for (let i = 0; i < 25; i++) {
        platno[i] = 0
    }
}

function vykresli() {
    for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
            led.plotBrightness(x, y, platno[y * 5 + x])
        }
    }
}

function reset_vejce() {
    
    bx = 2
    ex = randint(0, 4)
    ey = 0
    egg_skore = 0
    egg_start = input.runningTime()
}

function reset_hada() {
    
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
}

function kresli_masku(maska: number[], inverze: boolean) {
    let v: number;
    for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 5; x++) {
            v = maska[y * 5 + x]
            if (inverze) {
                v = 1 - v
            }
            
            if (v == 1) {
                led.plotBrightness(x, y, 255)
            } else {
                led.plotBrightness(x, y, 0)
            }
            
        }
    }
}

function vykresli_bad_apple(faze: number) {
    let scena = Math.idiv(faze, 2) % 6
    let inverze = faze % 2 == 1
    if (scena == 0) {
        kresli_masku(ba_jablko, inverze)
    } else if (scena == 1) {
        kresli_masku(ba_prechod1, inverze)
    } else if (scena == 2) {
        kresli_masku(ba_prechod2, inverze)
    } else if (scena == 3) {
        kresli_masku(ba_tanec1, inverze)
    } else if (scena == 4) {
        kresli_masku(ba_tanec2, inverze)
    } else {
        kresli_masku(ba_vir, inverze)
    }
    
}

function vykresli_lebku(faze: number) {
    basic.clearScreen()
    led.plotBrightness(1, 0, 160)
    led.plotBrightness(2, 0, 160)
    led.plotBrightness(3, 0, 160)
    led.plotBrightness(0, 1, 160)
    led.plotBrightness(2, 1, 160)
    led.plotBrightness(4, 1, 160)
    if (faze % 2 == 0) {
        led.plotBrightness(3, 1, 255)
    } else {
        led.plotBrightness(3, 1, 40)
    }
    
    led.plotBrightness(0, 2, 160)
    led.plotBrightness(1, 2, 160)
    led.plotBrightness(3, 2, 160)
    led.plotBrightness(4, 2, 160)
    led.plotBrightness(1, 3, 160)
    led.plotBrightness(2, 3, 160)
    led.plotBrightness(3, 3, 160)
    led.plotBrightness(1, 4, 140)
    led.plotBrightness(3, 4, 140)
}

function vykresli_rick(faze: number) {
    basic.clearScreen()
    led.plotBrightness(2, 0, 255)
    led.plotBrightness(2, 1, 220)
    led.plotBrightness(2, 2, 220)
    if (faze % 2 == 0) {
        led.plotBrightness(0, 0, 180)
        led.plotBrightness(1, 1, 220)
        led.plotBrightness(3, 2, 200)
        led.plotBrightness(1, 3, 200)
        led.plotBrightness(1, 4, 180)
        led.plotBrightness(3, 3, 200)
        led.plotBrightness(4, 4, 180)
    } else {
        led.plotBrightness(4, 0, 180)
        led.plotBrightness(3, 1, 220)
        led.plotBrightness(1, 2, 200)
        led.plotBrightness(1, 3, 200)
        led.plotBrightness(0, 4, 180)
        led.plotBrightness(3, 3, 200)
        led.plotBrightness(3, 4, 180)
    }
    
}

//  Main animation loop
basic.forever(function animace() {
    let rot: any;
    let nx: number;
    let ubehlo: number;
    let rychlost: number;
    let naklon: number;
    let vitr: number;
    let y: number;
    let x: number;
    let zdroj_x: number;
    let teplo: number;
    let ny: number;
    let novy_x: number;
    let novy_y: number;
    let abs_x: number;
    let abs_y: number;
    let naraz: boolean;
    let i: number;
    let jas: number;
    let idx: number;
    
    
    //  Smooth warp-speed animation while Shooting Stars is playing
    if (hraje_stars) {
        krok += 1
        ztmav(75)
        //  Two diagonal shooting stars streaking across space with fading trails
        st1_x -= 1
        st1_y += 1
        if (st1_x < 0 || st1_y > 4) {
            if (randint(0, 1) == 0) {
                st1_x = randint(1, 4)
                st1_y = 0
            } else {
                st1_x = 4
                st1_y = randint(0, 3)
            }
            
        }
        
        st2_x -= 1
        st2_y += 1
        if (st2_x < 0 || st2_y > 4) {
            if (randint(0, 1) == 0) {
                st2_x = randint(1, 4)
                st2_y = 0
            } else {
                st2_x = 4
                st2_y = randint(0, 3)
            }
            
        }
        
        nastav(st1_x, st1_y, 200)
        nastav(st2_x, st2_y, 170)
        //  Beat pulse in the corners whenever a synth note hits
        if (stars_puls > 0) {
            nastav(0, 0, 140)
            nastav(4, 0, 140)
            nastav(0, 4, 140)
            nastav(4, 4, 140)
            stars_puls = 0
        }
        
        //  Tumbling meme traveler spinning smoothly in the center
        rot = Math.idiv(krok, 2) % 4
        nastav(2, 2, 255)
        if (rot == 0) {
            nastav(2, 1, 255)
            nastav(2, 3, 220)
            nastav(1, 1, 150)
        } else if (rot == 1) {
            nastav(3, 1, 255)
            nastav(1, 3, 220)
            nastav(3, 2, 150)
        } else if (rot == 2) {
            nastav(3, 2, 255)
            nastav(1, 2, 220)
            nastav(3, 3, 150)
        } else {
            nastav(1, 1, 255)
            nastav(3, 3, 220)
            nastav(1, 2, 150)
        }
        
        vykresli()
        basic.pause(70)
        return
    }
    
    if (pauza_displej || hraje_song) {
        basic.pause(50)
        return
    }
    
    krok += 1
    //  MODE 1 (rezim 0): Egg Catcher (speeds up every 5 seconds)
    if (rezim == 0) {
        ztmav(95)
        if (krok % 2 == 0) {
            nx = input.acceleration(Dimension.X)
            if (nx > 200 && bx < 4) {
                bx += 1
            } else if (nx < -200 && bx > 0) {
                bx -= 1
            }
            
        }
        
        if (ey == 4 && ex == bx) {
            egg_skore += 1
            zvuk = 1
            nastav(bx, 3, 180)
            ey = 0
            ex = randint(0, 4)
        } else {
            ubehlo = Math.idiv(input.runningTime() - egg_start, 5000)
            rychlost = 7 - ubehlo
            if (rychlost < 2) {
                rychlost = 2
            }
            
            if (krok % rychlost == 0) {
                ey += 1
                if (ey == 4 && ex == bx) {
                    egg_skore += 1
                    zvuk = 1
                    nastav(bx, 3, 180)
                    ey = 0
                    ex = randint(0, 4)
                } else if (ey > 4) {
                    pauza_displej = true
                    zvuk = 7
                    basic.showIcon(IconNames.Sad)
                    basic.pause(450)
                    basic.showNumber(egg_skore, 80)
                    basic.pause(350)
                    reset_vejce()
                    smaz_platno()
                    pauza_displej = false
                    return
                }
                
            }
            
        }
        
        nastav(ex, ey, 220)
        nastav(bx, 4, 255)
        vykresli()
        basic.pause(70)
    } else if (rezim == 1) {
        //  MODE 2 (rezim 1): Magic Fire with Wind
        naklon = input.acceleration(Dimension.X)
        vitr = 0
        if (naklon > 280) {
            vitr = -1
        } else if (naklon < -280) {
            vitr = 1
        }
        
        for (y = 0; y < 4; y++) {
            for (x = 0; x < 5; x++) {
                zdroj_x = x + vitr
                if (zdroj_x < 0) {
                    zdroj_x = 0
                }
                
                if (zdroj_x > 4) {
                    zdroj_x = 4
                }
                
                teplo = platno[(y + 1) * 5 + zdroj_x] - randint(40, 85)
                nastav(x, y, teplo)
            }
        }
        for (x = 0; x < 5; x++) {
            nastav(x, 4, randint(170, 255))
        }
        vykresli()
        basic.pause(85)
    } else if (rezim == 2) {
        //  MODE 3 (rezim 2): Snake
        if (krok % 2 == 0) {
            nx = input.acceleration(Dimension.X)
            ny = input.acceleration(Dimension.Y)
            novy_x = had_x[0]
            novy_y = had_y[0]
            abs_x = nx
            if (abs_x < 0) {
                abs_x = -abs_x
            }
            
            abs_y = ny
            if (abs_y < 0) {
                abs_y = -abs_y
            }
            
            if (abs_x > abs_y && abs_x > 220) {
                if (nx > 0 && novy_x < 4) {
                    novy_x += 1
                } else if (nx < 0 && novy_x > 0) {
                    novy_x -= 1
                }
                
            } else if (abs_y > 220) {
                if (ny > 0 && novy_y < 4) {
                    novy_y += 1
                } else if (ny < 0 && novy_y > 0) {
                    novy_y -= 1
                }
                
            }
            
            if ((novy_x != had_x[0] || novy_y != had_y[0]) && !(novy_x == had_x[1] && novy_y == had_y[1])) {
                naraz = false
                for (i = 1; i < had_delka - 1; i++) {
                    if (had_x[i] == novy_x && had_y[i] == novy_y) {
                        naraz = true
                    }
                    
                }
                if (naraz) {
                    pauza_displej = true
                    zvuk = 7
                    basic.showIcon(IconNames.Skull)
                    basic.pause(450)
                    basic.showNumber(skore, 80)
                    basic.pause(350)
                    reset_hada()
                    smaz_platno()
                    pauza_displej = false
                    return
                }
                
                i = had_delka - 1
                while (i > 0) {
                    had_x[i] = had_x[i - 1]
                    had_y[i] = had_y[i - 1]
                    i -= 1
                }
                had_x[0] = novy_x
                had_y[0] = novy_y
                if (had_x[0] == jab_x && had_y[0] == jab_y) {
                    skore += 1
                    zvuk = 3
                    if (had_delka < 15) {
                        had_x[had_delka] = had_x[had_delka - 1]
                        had_y[had_delka] = had_y[had_delka - 1]
                        had_delka += 1
                    }
                    
                    jab_x = randint(0, 4)
                    jab_y = randint(0, 4)
                    if (jab_x == had_x[0] && jab_y == had_y[0]) {
                        jab_x = (had_x[0] + 2) % 5
                    }
                    
                }
                
            }
            
        }
        
        smaz_platno()
        nastav(jab_x, jab_y, vlna[krok * 2 % 8])
        for (i = 0; i < had_delka; i++) {
            jas = 255 - i * 15
            if (jas < 55) {
                jas = 55
            }
            
            nastav(had_x[i], had_y[i], jas)
        }
        vykresli()
        basic.pause(85)
    } else if (rezim == 3) {
        //  MODE 4 (rezim 3): Aurora Borealis
        naklon = input.acceleration(Dimension.X)
        if (naklon < -250) {
            aurora_posun -= 1
        } else {
            aurora_posun += 1
        }
        
        for (y = 0; y < 5; y++) {
            for (x = 0; x < 5; x++) {
                idx = (x + y + aurora_posun) % 8
                nastav(x, y, vlna[idx])
            }
        }
        vykresli()
        if (naklon > 400 || naklon < -400) {
            basic.pause(60)
        } else {
            basic.pause(130)
        }
        
    }
    
})
//  Background sound effects loop
basic.forever(function zvuky() {
    
    if (zvuk == 0 || hraje_song) {
        basic.pause(30)
        return
    }
    
    let efekt = zvuk
    zvuk = 0
    if (efekt == 1) {
        music.playTone(587, 45)
        music.playTone(880, 65)
    } else if (efekt == 3) {
        music.playTone(523, 45)
        music.playTone(659, 45)
        music.playTone(784, 55)
        music.playTone(1046, 75)
    } else if (efekt == 4) {
        music.playTone(440, 45)
        music.playTone(587, 65)
    } else if (efekt == 5) {
        music.playTone(740, 40)
        music.playTone(988, 60)
    } else if (efekt == 7) {
        music.playTone(392, 120)
        music.playTone(330, 120)
        music.playTone(262, 240)
    }
    
})
//  Pin 0: Shooting Stars (Bag Raiders)
input.onPinPressed(TouchPin.P0, function on_pin_pressed_p0() {
    
    if (hraje_song) {
        return
    }
    
    hraje_song = true
    zastavit_song = false
    smaz_platno()
    hraje_stars = true
    for (let r = 0; r < 4; r++) {
        for (let i = 0; i < stars_tony.length; i++) {
            if (zastavit_song) {
                break
            }
            
            stars_puls = 1
            music.playTone(stars_tony[i], stars_delky[i] - 20)
            basic.pause(20)
        }
        if (zastavit_song) {
            break
        }
        
    }
    hraje_stars = false
    basic.pause(80)
    smaz_platno()
    basic.clearScreen()
    hraje_song = false
})
//  Pin 1: Megalovania
input.onPinPressed(TouchPin.P1, function on_pin_pressed_p1() {
    
    if (hraje_song) {
        return
    }
    
    hraje_song = true
    zastavit_song = false
    basic.pause(60)
    let faze = 0
    for (let b = 0; b < mega_start.length; b++) {
        if (zastavit_song) {
            break
        }
        
        for (let h = 0; h < 2; h++) {
            if (zastavit_song) {
                break
            }
            
            vykresli_lebku(faze)
            faze += 1
            music.playTone(mega_start[b], 95)
            basic.pause(25)
        }
        for (let i = 0; i < mega_zbytek.length; i++) {
            if (zastavit_song) {
                break
            }
            
            vykresli_lebku(faze)
            faze += 1
            if (mega_zbytek[i] == 0) {
                basic.pause(mega_delky[i])
            } else {
                music.playTone(mega_zbytek[i], mega_delky[i] - 25)
                basic.pause(25)
            }
            
        }
    }
    basic.clearScreen()
    hraje_song = false
})
//  Pin 2: Rickroll (Never Gonna Give You Up)
input.onPinPressed(TouchPin.P2, function on_pin_pressed_p2() {
    
    if (hraje_song) {
        return
    }
    
    hraje_song = true
    zastavit_song = false
    basic.pause(60)
    for (let i = 0; i < rick_tony.length; i++) {
        if (zastavit_song) {
            break
        }
        
        vykresli_rick(i)
        if (rick_tony[i] == 0) {
            basic.pause(rick_delky[i])
        } else {
            music.playTone(rick_tony[i], rick_delky[i] - 20)
            basic.pause(20)
        }
        
    }
    basic.clearScreen()
    hraje_song = false
})
//  Buttons A+B: Bad Apple!! on LEDs and sound
input.onButtonPressed(Button.AB, function on_button_pressed_ab() {
    
    if (hraje_song) {
        return
    }
    
    hraje_song = true
    zastavit_song = false
    basic.pause(60)
    for (let i = 0; i < ba_tony.length; i++) {
        if (zastavit_song) {
            break
        }
        
        vykresli_bad_apple(i)
        music.playTone(ba_tony[i], ba_delky[i] - 20)
        basic.pause(20)
    }
    basic.clearScreen()
    hraje_song = false
})
//  Button A: switch between the 4 modes
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    
    if (hraje_song) {
        return
    }
    
    pauza_displej = true
    rezim = (rezim + 1) % 4
    zvuk = 4
    smaz_platno()
    if (rezim == 0) {
        reset_vejce()
    } else if (rezim == 2) {
        reset_hada()
    }
    
    basic.showNumber(rezim + 1, 70)
    basic.pause(200)
    pauza_displej = false
})
//  Button B: mode action (or stop song early)
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    let i: number;
    
    if (hraje_song) {
        zastavit_song = true
        return
    }
    
    if (rezim == 0) {
        pauza_displej = true
        basic.showNumber(egg_skore, 80)
        basic.pause(300)
        pauza_displej = false
    } else if (rezim == 1) {
        for (i = 0; i < 6; i++) {
            nastav(randint(0, 4), randint(0, 2), 255)
        }
        zvuk = 5
    } else if (rezim == 2) {
        pauza_displej = true
        basic.showNumber(skore, 80)
        basic.pause(300)
        pauza_displej = false
    } else if (rezim == 3) {
        for (i = 0; i < 25; i++) {
            platno[i] = 255
        }
        vykresli()
        zvuk = 5
    }
    
})
//  Shake: sparks or aurora flash
input.onGesture(Gesture.Shake, function on_gesture_shake() {
    
    if (hraje_song) {
        return
    }
    
    if (rezim == 1 || rezim == 3) {
        for (let i = 0; i < 8; i++) {
            nastav(randint(0, 4), randint(0, 4), 255)
        }
        zvuk = 5
    }
    
})
