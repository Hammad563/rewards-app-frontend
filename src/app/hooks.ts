import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export const useAppDispatch = () => useDispatch();
export const useAppSelector = (selector: (state: RootState) => any) =>
  useSelector(selector);