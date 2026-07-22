import { SetStateAction, Dispatch, SyntheticEvent } from "react";

export const handleCloseSnackBar = (
  setOpen: Dispatch<SetStateAction<boolean>>,
  reason?: string,
  e?: SyntheticEvent | Event
) => {
  if (reason === "clickaway") {
    e;
    return;
  }

  setOpen(false);
};
