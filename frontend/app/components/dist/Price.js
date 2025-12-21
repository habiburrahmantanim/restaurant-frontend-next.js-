"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var Price = function (_a) {
    var price = _a.price, id = _a.id, options = _a.options;
    var _b = react_1.useState(1), quantity = _b[0], setQuantity = _b[1];
    var _c = react_1.useState(0), selected = _c[0], setSelected = _c[1];
    var _d = react_1.useState(price), total = _d[0], setTotal = _d[1];
    // update total when option or quantity changes
    react_1.useEffect(function () {
        var _a;
        var optionPrice = ((_a = options === null || options === void 0 ? void 0 : options[selected]) === null || _a === void 0 ? void 0 : _a.additionalPrice) || 0;
        setTotal((price + optionPrice) * quantity);
    }, [price, selected, quantity, options]);
    return (react_1["default"].createElement("div", { className: "flex flex-col gap-6" },
        react_1["default"].createElement("h2", { className: "font-bold text-2xl" },
            "$",
            total.toFixed(2)),
        options && (react_1["default"].createElement("div", { className: "flex gap-4" }, options.map(function (option, index) { return (react_1["default"].createElement("button", { key: option.title, className: "min-w-20 p-2 rounded-md ring-1 ring-red-500\n                " + (selected === index
                ? "bg-red-500 text-white"
                : "bg-white text-red-500"), onClick: function () { return setSelected(index); } }, option.title)); }))),
        react_1["default"].createElement("div", { className: "flex items-center justify-between gap-4" },
            react_1["default"].createElement("div", { className: "flex items-center justify-between w-full p-3 ring-1 ring-red-500 rounded-md" },
                react_1["default"].createElement("span", null, "Quantity"),
                react_1["default"].createElement("div", { className: "flex items-center gap-4" },
                    react_1["default"].createElement("button", { onClick: function () { return setQuantity(function (prev) { return (prev > 1 ? prev - 1 : 1); }); } }, "<"),
                    react_1["default"].createElement("span", null, quantity),
                    react_1["default"].createElement("button", { onClick: function () { return setQuantity(function (prev) { return (prev < 9 ? prev + 1 : 9); }); } }, ">"))),
            react_1["default"].createElement("button", { className: "uppercase h-12 px-6 font-bold bg-red-500 text-white rounded-md ring-1 ring-red-500" }, "Add to Cart"))));
};
exports["default"] = Price;
