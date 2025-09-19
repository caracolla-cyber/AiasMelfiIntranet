import NavigationCard from '../NavigationCard';
import protoIconUrl from "@assets/proto_1758313931792.png";

export default function NavigationCardExample() {
  return (
    <div className="p-8 bg-background">
      <NavigationCard
        title="Protocollo"
        href="http://proto.aiasmelfi.it"
        icon={protoIconUrl}
        iconAlt="Icona Protocollo - Gestione documenti"
      />
    </div>
  );
}