export class Transaction {
    constructor(amount, description, isCompleted) {
        this._amount = amount;
        this._description = description;
        this._isCompleted = isCompleted;
    }
    get amount() {
        return this._amount;
    }
    set amount(value) {
        this._amount = value;
    }
    get description() {
        return this._description;
    }
    set description(value) {
        this._description = value;
    }
    get isCompleted() {
        return this._isCompleted;
    }
    set isCompleted(value) {
        this._isCompleted = value; 
    }
    confirm() {
        this._isCompleted = true;
    }
    show() {
        console.log("Сумма: " + this._amount);
        console.log("Описание: " + this._description);
        console.log("Завершена: " + this._isCompleted);
    }
    delete() {
    delete this._amount;
    delete this._description;
    delete this._isCompleted;
    }
    copy() {
        return this;
    }
    static clone(obj) {
        return new Transaction(obj.amount, obj.description, obj.isCompleted);
    }
}
