import { Transfer } from "./transfer.js";

let transfers = [
    new Transfer(500, "Оплата за интернет", true, false),
    new Transfer(12000, "Перевод в другую страну", false, true)
];
for (let i = 0; i < transfers.length; i++) {
    transfers[i].show();
}
