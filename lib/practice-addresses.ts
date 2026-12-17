export const practiceAddresses = {
  samiya: {
    streetAddress: "120 Rue de Grande-Île",
    addressLocality: "Salaberry-de-Valleyfield",
    addressRegion: "QC",
    postalCode: "J6S 3M6",
    addressCountry: "CA",
  },
  actionSport: {
    streetAddress: "1020 Bd Monseigneur-Langlois #210",
    addressLocality: "Salaberry-de-Valleyfield",
    addressRegion: "QC",
    postalCode: "J6S 0M2",
    addressCountry: "CA",
  },
  ovpac: {
    streetAddress: "320 Chem. Larocque",
    addressLocality: "Salaberry-de-Valleyfield",
    addressRegion: "QC",
    postalCode: "J6T 4S2",
    addressCountry: "CA",
  },
};

export function formatPracticeAddress(
  address: (typeof practiceAddresses)[keyof typeof practiceAddresses],
) {
  return `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
}
