import os
import time
import math

def main():
    a = 0
    b = 0
    
    # Precompute clear screen string and frame configuration
    clear_screen = "\x1b[H"
    
    while True:
        z = [0] * 1760
        b_buffer = [' '] * 1760
        
        j = 0
        while j < 6.28:
            j += 0.07
            i = 0
            while i < 6.28:
                i += 0.02
                
                sin_i = math.sin(i)
                cos_j = math.cos(j)
                sin_a = math.sin(a)
                sin_j = math.sin(j)
                cos_a = math.cos(a)
                cos_j_2 = cos_j + 2
                mess = 1 / (sin_i * cos_j_2 * sin_a + sin_j * cos_a + 5)
                cos_i = math.cos(i)
                cos_b = math.cos(b)
                sin_b = math.sin(b)
                t = sin_i * cos_j_2 * cos_a - sin_j * sin_a
                
                # 3D Coordinate projection to 2D screen
                x = int(40 + 30 * mess * (cos_i * cos_j_2 * cos_b - t * sin_b))
                y = int(12 + 15 * mess * (cos_i * cos_j_2 * sin_b + t * cos_b))
                o = int(x + 80 * y)
                
                # Calculate lighting luminance
                n = int(8 * ((sin_j * sin_a - sin_i * math.cos(j) * cos_a) * cos_b - sin_i * math.cos(j) * sin_a - sin_j * cos_a - cos_i * math.cos(j) * sin_b))
                
                if 0 <= y < 22 and 0 <= x < 80 and mess > z[o]:
                    z[o] = mess
                    # Map luminance values to matching ASCII shades
                    b_buffer[o] = ".,-~:;=!*#$@"[n if n > 0 else 0]
        
        # Print frame buffer
        print(clear_screen, end="")
        for k in range(1760):
            print(b_buffer[k], end="" if (k + 1) % 80 != 0 else "\n")
            
        a += 0.04
        b += 0.02
        time.sleep(0.03)

if _name_ == "_main_":
    # Clear screen initially
    print("\x1b[2J")
    main()