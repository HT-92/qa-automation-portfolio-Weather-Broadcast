const {test, expect} = require('@playwright/test');
const { WeatherHomePage } = require('../pages/weather-home.page');
const { WeatherForecastPage } = require('../pages/weather-forecast.page');

test.describe('BBC Weather UI tests', () => {
    let weatherHomePage;
    let weatherForecastPage;

    test.beforeEach(async ({ page }) => {
        weatherHomePage = new WeatherHomePage(page);
        weatherForecastPage = new WeatherForecastPage(page);

        await weatherHomePage.navigate();
    });

    test('BBC Home page should load successfuly', async ({ page }) => {

        await expect(page).toHaveURL(/bbc\.com\/weather/);
        await expect(weatherHomePage.searchInput).toBeVisible();
    });

    test('Autocomplete suggestions should display when searching up a location', async ({ page }) => {
        await weatherHomePage.searchLocation('London');
        await expect(weatherHomePage.searchSuggestions.first()).toBeVisible();
    });

    test('Selected location displays weather forecast', async ({ page }) => {
        await weatherHomePage.searchLocation('London');
        await weatherHomePage.selectLocation('London');

        await weatherHomePage.verifySelectedLocation('London');

        const locationName = await weatherForecastPage.getLocationName();

        expect (locationName).toContain('London');

        await weatherForecastPage.verifyForecastIsDisplayed();
    });
});