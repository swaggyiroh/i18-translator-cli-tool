import curses

from views.settings import settingsMenu
from views.find import findMenu
from views.add import addMenu

OPTIONS = ["Settings", "Add Translation", "Search Translation"]


def draw_options(stdscr, selected):
    for index, option in enumerate(OPTIONS):
        if index == selected:
            stdscr.addstr(index, 1, f"> {option}")
        else:
            stdscr.addstr(index, 1, f"  {option}")


def show_selected(stdscr, option):
    match option:
        case 0:
            settingsMenu(stdscr)
        case 1:
            findMenu(stdscr)
        case 2:
            addMenu(stdscr)


def main(stdscr):
    curses.curs_set(0)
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
        elif key in ("\n", "KEY_ENTER", "l"):
            show_selected(stdscr, x)
        elif key in ("q"):
            quit()

        stdscr.clear()
        draw_options(stdscr, x)
        stdscr.refresh()


curses.wrapper(main)
