const { expect } = require('@playwright/test');

class WeatherHomePage {
    constructor(page) {
        this.page = page;

        this.searchInput = page.getByRole('combobox', {
            name: 'Enter a city'
        });
        this.acceptCookiesButton = page.getByRole('button', {
            name: 'I agree',
            exact: true
        });

          // Autocomplete suggestions
        this.searchSuggestions = page.locator('#location-list');
        this.locationOptions = this.searchSuggestions.locator('li');

         // Weather page heading - will probably be used for verification
        this.weatherHeading = page.getByRole('heading', {
            name: /weather/i
        });
    }

    async navigate() {
        await this.page.goto('https://www.bbc.com/weather');
        
        await this.acceptCookies();
    }

    async acceptCookies() {
        if(await this.acceptCookiesButton.isVisible().catch(() => false)) {
            await this.acceptCookiesButton.click();
        }
    }

    async searchLocation(location) {
        await this.searchInput.click();
        await this.searchInput.fill('');
        await this.searchInput.pressSequentially(location, {
            delay: 150
        });

        await expect(this.searchSuggestions).toBeVisible({
            timeout: 10000
        });
        
        await expect(this.locationOptions.first()).toBeVisible();
    }

    async selectLocation(location) {
        const suggestion = this.locationOptions.getByRole('link', {
            name: new RegExp(`^${location},`)
        });

        await suggestion.waitFor({
            state: 'visible'
        });

        await suggestion.click();
    }

    async verifySelectedLocation (location) {
        await this.page.getByRole('heading', {
            name: location,
            exact: true
        }).waitFor({
            state: 'visible'
        });
    }
}

module.exports = { WeatherHomePage };