"""Check the built directory on the macOS release runner."""

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.safari.service import Service
from selenium.webdriver.support.ui import Select, WebDriverWait


def verify(driver):
    driver.get("http://127.0.0.1:4173/")
    wait = WebDriverWait(driver, 15)
    links = (By.CSS_SELECTOR, "a.game-launch-btn")
    favorite = (By.CSS_SELECTOR, ".favorite-btn")
    entries = wait.until(lambda page: page.find_elements(*links))
    views = driver.find_elements(By.CSS_SELECTOR, ".library-views button")
    assert not driver.find_elements(By.CSS_SELECTOR, ".library-views .pill-count")
    urls = [entry.get_attribute("href") for entry in entries]
    assert len(urls) == len(set(urls)) and all(url.startswith("https://") for url in urls)

    dirilend = "https://lunora-gather.github.io/Dirilend/"
    assert dirilend in urls
    featured = driver.find_elements(By.CSS_SELECTOR, "[data-featured=true]")
    if featured:
        assert featured[0].find_element(By.CSS_SELECTOR, ".new-mark").is_displayed()
    assert driver.find_element(By.ID, "lobby-heading").text == "月下漫游"
    picker = driver.find_element(By.CSS_SELECTOR, ".category-select")
    genre = Select(picker)
    genre.select_by_value("叙事探索")
    wait.until(lambda page: len(page.find_elements(*links)) == 2)
    assert genre.first_selected_option.text == "叙事探索"
    assert picker.value_of_css_property("outline-style") == "none"
    genre.select_by_index(0)
    wait.until(lambda page: len(page.find_elements(*links)) == len(entries))

    search = driver.find_element(By.CSS_SELECTOR, ".search-input")
    search.send_keys("2048")
    wait.until(lambda page: len(page.find_elements(*links)) == 1)
    assert driver.find_element(*links).get_attribute("href").endswith("/2048/")
    driver.find_element(*favorite).click()
    driver.find_element(By.CSS_SELECTOR, ".clear-search").click()
    assert views[1].find_element(By.CLASS_NAME, "pill-count").text == "1"
    views[1].click()
    wait.until(lambda page: len(page.find_elements(*links)) == 1)
    assert driver.find_element(*links).get_attribute("href").endswith("/2048/")
    driver.find_element(*favorite).click()
    driver.find_element(By.CSS_SELECTOR, "main .glass button").click()
    wait.until(lambda page: len(page.find_elements(*links)) == len(entries))
    assert not views[1].find_elements(By.CLASS_NAME, "pill-count")
    assert driver.switch_to.active_element == views[0]

    shell = driver.find_element(By.CSS_SELECTOR, ".portal-shell")
    old_theme = shell.get_attribute("data-theme")
    driver.find_element(By.CSS_SELECTOR, ".header-actions button").click()
    wait.until(lambda _: shell.get_attribute("data-theme") != old_theme)
    driver.refresh()
    wait.until(lambda page: page.find_elements(*links))
    assert driver.find_element(By.CSS_SELECTOR, ".portal-shell").get_attribute("data-theme") != old_theme
    # Exercise navigation through the real HTML game, including cross-origin Back.
    search = driver.find_element(By.CSS_SELECTOR, ".search-input")
    search.send_keys("dirilend")
    wait.until(lambda page: len(page.find_elements(*links)) == 1)
    game = driver.find_element(*links)
    assert game.get_attribute("href") == dirilend
    game.click()
    wait.until(lambda page: page.current_url == dirilend)
    wait.until(lambda page: page.find_elements(By.CSS_SELECTOR, ".board"))
    driver.back()
    try:
        wait.until(lambda page: page.current_url == "http://127.0.0.1:4173/" and page.find_elements(*links))
        state = driver.execute_script("""
            return { entry: history.state, query: document.querySelector('.search-input')?.value,
                     count: document.querySelectorAll('a.game-launch-btn').length }
        """)
        print("Restored library:", state)
        assert state["query"] == "dirilend" and state["count"] == 1
    except Exception:
        print("After Back:", driver.current_url, driver.title, len(driver.find_elements(*links)))
        raise
    assert not driver.find_elements(By.CSS_SELECTOR, ".new-mark")
    driver.find_element(By.CSS_SELECTOR, ".clear-search").click()
    assert driver.find_element(By.CSS_SELECTOR, ".play-again").get_attribute("href") == dirilend
    driver.find_element(By.CSS_SELECTOR, ".header-actions [aria-haspopup]").click()
    wait.until(lambda page: page.find_element(By.CSS_SELECTOR, "dialog[open] .settings-stats").is_displayed())
    wait.until(lambda page: page.execute_script("""
        const dialog = document.querySelector('dialog[open]');
        if (!dialog || dialog.getAnimations().length) return false;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        return left >= 0 && right <= innerWidth && top >= 0 && bottom <= innerHeight
            && Math.abs(left + right - innerWidth) < 20
            && Math.abs(top + bottom - innerHeight) < 20;
    """))
    # Check the native tap overlay separately from keyboard focus styling.
    assert driver.execute_script("""
        if (!CSS.supports('-webkit-tap-highlight-color', 'transparent')) return true;
        const targets = document.querySelectorAll('a, button, input, select, label, .game-name, .setting-toggle span');
        return [...targets].every(el =>
            ['transparent', 'rgba(0, 0, 0, 0)'].includes(getComputedStyle(el).webkitTapHighlightColor)
        );
    """)
    languages = driver.find_elements(By.CSS_SELECTOR, ".language-options button")
    languages[2].click()
    wait.until(lambda page: page.find_element(By.ID, "settings-title").text == "Settings")
    languages[0].click()
    switches = driver.find_elements(By.CSS_SELECTOR, "dialog .setting-toggle")
    assert len(switches) == 4
    switches[-1].click()
    wait.until(lambda page: page.find_element(By.CSS_SELECTOR, ".address-link")).click()
    fields = driver.find_elements(By.CSS_SELECTOR, ".address-field input")
    assert len(fields) == len(entries)
    fields[0].send_keys("0")
    wait.until(lambda _: fields[0].get_attribute("aria-invalid") == "true")
    fields[0].clear()
    driver.find_element(By.CSS_SELECTOR, ".settings-heading .sheet-action:first-child").click()
    wait.until(lambda page: page.find_element(By.CSS_SELECTOR, ".address-link").is_displayed())
    switches[-1].click()
    driver.find_element(By.CSS_SELECTOR, ".close-settings").click()
    wait.until(lambda page: page.execute_script("""
        return !document.querySelector('dialog[open]') &&
            document.activeElement.matches('.header-actions [aria-haspopup]');
    """))
    print(f"Safari {driver.capabilities['browserVersion']}: {len(entries)} game links, search, favorites, theme, history, replay, settings, languages, addresses and focus passed")


if __name__ == "__main__":
    with webdriver.Safari(service=Service(executable_path="/usr/bin/safaridriver")) as safari:
        verify(safari)
