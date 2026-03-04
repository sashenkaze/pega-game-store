import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";
import CardListHorizontal from "../components/CardListHorizontal";

export default function Library() {
  const { library } = useContext(LibraryContext);

  return (
    <CardListHorizontal data={library} />
  )
}