import axios from "axios";
import { useEffect, useState } from "react";

export const useApps = () => {
  const [apps, setApps] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        setApps(data);
        setLoading(false);
      });
  }, []);
  return { apps, loading };
};
