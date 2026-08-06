def draw_options(stdscr, selected):
    for index, option in enumerate(OPTIONS):
        if index == selected:
            stdscr.addstr(index, 1, f"> {option}")
        else:
            stdscr.addstr(index, 1, f"  {option}")


OPTIONS = ["add language file", "current language files"]


def settingsMenu(stdscr):

    stdscr.clear()

    x = 0
    draw_options(stdscr, x)
    stdscr.refresh()

    while True:
        key = stdscr.getkey()
        if key in ("KEY_UP", "k"):
            if x > 0:
                x -= 1
        elif key in ("KEY_DOWN", "j"):
            if x < len(OPTIONS) - 1:
                x += 1
        elif key in ("q"):
            quit()

        stdscr.clear()
        draw_options(stdscr, x)
        stdscr.refresh()
