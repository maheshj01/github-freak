class Constants {
    /** Month (0-indexed) during which the Year in Review option is shown. 11 = December. */
    public static readonly kYearInReviewMonth = 11;
    public static readonly clipTextGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400';

    /** True for the entire month of December, when the Year in Review option should be shown. */
    public static isYearInReviewSeason(date: Date = new Date()): boolean {
        return date.getMonth() === Constants.kYearInReviewMonth;
    }
}

export default Constants;
