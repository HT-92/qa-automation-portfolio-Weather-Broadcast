class WeatherForecastPage {

    constructor(page) {
        this.page = page;

        this.locationHeading = page.getByRole('heading', { level: 1 });

        this.timeOfDayForecast = page.getByText(/^(Tonight|Today)$/);

    }


    async getLocationName() {
        await this.locationHeading.waitFor({
            state: 'visible'
        });

        return (await this.locationHeading.textContent()).trim();
    }

    async verifyForecastIsDisplayed() {
        await this.timeOfDayForecast.waitFor({
            state: 'visible'
        });
    }
}

module.exports = {WeatherForecastPage};