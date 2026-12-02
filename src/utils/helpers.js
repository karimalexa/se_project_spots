export function setButtonTxt(
  isLoading,
  button,
  defaultText = "Save",
  loadingText = "Saving...",
) {
  button.textContent = isLoading ? loadingText : defaultText;
}
