import { atom } from "recoil";

// Todo list state
export const todoListState = atom({
  key: "todoListState",
  default: [],
});

// Input state
export const todoInputState = atom({
  key: "todoInputState",
  default: "",
});