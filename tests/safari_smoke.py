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
    # Exercise the launch handler without depending on another site's uptime.
    search = driver.find_element(By.CSS_SELECTOR, ".search-input")
    search.send_keys("dirilend")
    wait.until(lambda page: len(page.find_elements(*links)) == 1)
    game = driver.find_element(*links)
    assert game.get_attribute("href") == dirilend
    driver.execute_script("arguments[0].href = '/art/dirilend.svg'", game)
    game.click()
    wait.until(lambda page: page.current_url.endswith("/art/dirilend.svg"))
    driver.back()
    wait.until(lambda page: len(page.find_elements(*links)) == 1)
    assert driver.find_element(By.CSS_SELECTOR, ".search-input").get_attribute("value") == "dirilend"
    assert not driver.find_elements(By.CSS_SELECTOR, ".new-mark")
    driver.find_element(By.CSS_SELECTOR, ".clear-search").click()
    assert driver.find_element(By.CSS_SELECTOR, ".play-again").get_attribute("href") == dirilend
    driver.find_element(By.CSS_SELECTOR, ".header-actions [aria-haspopup]").click()
    wait.until(lambda page: page.find_element(By.CSS_SELECTOR, "dialog[open] .settings-stats").is_displayed())
    print(f"Safari {driver.capabilities['browserVersion']}: {len(entries)} game links, search, favorites, theme, history, replay link and stats passed")


if __name__ == "__main__":
    with webdriver.Safari(service=Service(executable_path="/usr/bin/safaridriver")) as safari:
        verify(safari)
