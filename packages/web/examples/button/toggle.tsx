import { FavoriteFilledIcon, FavoriteIcon } from "@authentiq-tech/icons";
import { useState } from "react";
import { Button } from "../../src/components/button";

export function ToggleButton() {
  const [selected, setSelected] = useState(false);
  return (
    <Button variant="tonal" selected={selected} onClick={() => setSelected(!selected)}
      leadingIcon={selected ? <FavoriteFilledIcon /> : <FavoriteIcon />}>
      Favorite
    </Button>
  );
}
