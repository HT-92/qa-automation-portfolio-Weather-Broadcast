class WeatherHomePage {
    constructor(page) {
        this.page = page;

        this.searchInput = page.getByRole('combobox');
    }

    async navigate() {
        await this.page.goto('https://www.bbc.com/weather');
    }

    async searchLocation(location) {
        await this.searchInput.fill(location);
    }
}

module.exports = { WeatherHomePage };