import { Transaction } from "./transaction.js";

export class Transfer extends Transaction {
    constructor(amount, description, isCompleted, isInternational) {
        super(amount, description, isCompleted);
        this._isInternational = isInternational;
        this._complete = undefined;
    }
    get isInternational() {
        return this._isInternational;
    }
    set isInternational(value) {
        this._isInternational = value;
    }
    show() {
        super.show();
        console.log("Международный: " + this._isInternational);
    }
    static clone(obj) {
        return new Transfer(obj.amount, obj.description, obj.isCompleted, obj.isInternational);
    }
}
