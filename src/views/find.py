def findMenu(stdscr):
    stdscr.clear()
    stdscr.addstr(1, 1, "test")
    stdscr.addstr(3, 1, "Press any key to go back...")
    stdscr.refresh()
    stdscr.getkey()
