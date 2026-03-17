export class ISalesHistory {
    constructor() {
        this.quantity = 0;
        this.timeStamp = new Date();
    }
    get timeStampFormatted() {
        return this.timeStamp.toString();
    }
}
//# sourceMappingURL=ISalesHistory.js.map