class WeatherHomePage {
    constructor(page) {
        this.page = page;

        this.searchInput = page.getByRole('combobox');
        this.acceptCookiesButton = page.getByRole('button', {
            name: 'I agree',
            exact: true
        });

          // Autocomplete suggestions
        this.searchSuggestions = page.locator('[role="list"]');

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
        await this.searchInput.fill(location);

        // Everything below - Wait until autocomplete suggestions appear
        await this.searchSuggestions.first().waitFor({
            state: 'visible'
        });
    }

    async selectLocation(location) {
        const suggestion = this.page.getByText(location, {
            exact: true
        });

        await suggestion.waitFor({
            state: 'visible'
        });

        await suggestion.click();
    }

    async verifySelectedLocation (location) {
        await this.page.getByRole(location, {
            exact: true
        }).waitFor({
            state: 'visible'
        });
    }
}

module.exports = { WeatherHomePage };