'use client';
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var image_1 = require("next/image");
var link_1 = require("next/link");
var CartIcon_1 = require("./CartIcon");
var links = [
    { id: 1, title: 'Home', url: '/' },
    { id: 2, title: 'Menu', url: '/menu' },
    { id: 3, title: 'About', url: '/about' },
    { id: 4, title: 'Contact', url: '/contact' },
];
var Menu = function () {
    var _a = react_1.useState(false), open = _a[0], setOpen = _a[1];
    //temorary data
    var user = false;
    return (react_1["default"].createElement("div", { className: "" },
        react_1["default"].createElement("div", { className: ":hidden absolute left-4" },
            !open ? (react_1["default"].createElement(image_1["default"], { src: "/open.png", alt: "", width: 20, height: 20, style: { cursor: "pointer" }, onClick: function () { return setOpen(true); } })) : (react_1["default"].createElement(image_1["default"], { src: "/close.png", alt: "", width: 20, height: 20, style: { cursor: "pointer" }, onClick: function () { return setOpen(false); } })),
            open && (react_1["default"].createElement("div", { className: "bg-red-500 text-white absolute left-0 top-24 h-[calc(100vh-6rem)] w-full flex flex-col gap-2 items-center justify-center text-3xl z-10" },
                links.map(function (item) { return (react_1["default"].createElement(link_1["default"], { href: item.url, key: item.id, onClick: function () { return setOpen(false); } }, item.title)); }),
                react_1["default"].createElement(link_1["default"], { href: user ? "/logout" : "/login", onClick: function () { return setOpen(false); } }, user ? "Logout" : "Login"),
                react_1["default"].createElement(link_1["default"], { href: "/cart", onClick: function () { return setOpen(false); } },
                    react_1["default"].createElement(CartIcon_1["default"], null))))),
        react_1["default"].createElement("div", { className: "" },
            links.map(function (item) { return (react_1["default"].createElement(link_1["default"], { href: item.url, key: item.id }, item.title)); }),
            react_1["default"].createElement(link_1["default"], { href: user ? "/logout" : "/login" }, user ? "Logout" : "Login"),
            react_1["default"].createElement(link_1["default"], { href: "/cart" },
                react_1["default"].createElement(CartIcon_1["default"], null)))));
};
exports["default"] = Menu;
