export function setOn(target, other1, other2) {
  target.classList.add("on");
  target.classList.remove("off");

  other1.classList.add("off");
  other1.classList.remove("on");

  other2.classList.add("off");
  other2.classList.remove("on");
}