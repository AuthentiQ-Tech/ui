import { useState } from "react";
import { RoutingMatrix, type RoutePoint } from "../../src/components/routing-matrix";

export function BasicRoutingMatrix() {
  const [routes, setRoutes] = useState<RoutePoint[]>([]);
  return (
    <RoutingMatrix
      label="Routes"
      sources={["Pulpit"]}
      destinations={["House"]}
      routes={routes}
      onToggle={(source, destination, routed) => {
        setRoutes((current) => routed ? [...current, { source, destination }] : current.filter((route) => route.source !== source || route.destination !== destination));
      }}
    />
  );
}
