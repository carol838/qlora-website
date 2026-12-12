const catalogs = {
  tanklessRO: {
    href: '/catalogs/QLORA-Tankless-RO-Systems-Catalog-2026.pdf',
    fileName: 'QLORA-Tankless-RO-Systems-Catalog-2026.pdf',
    analyticsName: 'tankless_ro_systems',
    year: '2026',
    ariaLabel: 'Download QLORA Tankless RO Systems Catalog 2026',
  },
  showerSolutions: {
    href: '/catalogs/QLORA-Shower-Solutions-Catalog-2026.pdf',
    fileName: 'QLORA-Shower-Solutions-Catalog-2026.pdf',
    analyticsName: 'shower_solutions',
    year: '2026',
    ariaLabel: 'Download QLORA Shower Solutions Catalog 2026',
  },
  waterDispenserSolutions: {
    href: '/catalogs/QLORA-Water-Dispenser-Solutions-Catalog-2026.pdf',
    fileName: 'QLORA-Water-Dispenser-Solutions-Catalog-2026.pdf',
    analyticsName: 'water_dispenser_solutions',
    year: '2026',
    ariaLabel: 'Download QLORA Water Dispenser Solutions Catalog 2026',
  },
  waterFiltration: {
    href: '/catalogs/QLORA-Filter-Solutions-Catalog-2026.pdf',
    fileName: 'QLORA-Filter-Solutions-Catalog-2026.pdf',
    analyticsName: 'water_filtration',
    year: '2026',
    ariaLabel: 'Download QLORA Filter Solutions Catalog 2026',
  },
} as const

type CatalogDownloadLinkProps = {
  label: string
  pageType: 'homepage' | 'ro_systems' | 'tankless_ro' | 'shower_solutions' | 'water_dispensers' | 'water_filtration' | 'technical_knowledge' | 'product_detail'
  catalog?: keyof typeof catalogs
  className?: string
}

export default function CatalogDownloadLink({ label, pageType, catalog = 'tanklessRO', className = 'button-secondary' }: CatalogDownloadLinkProps) {
  const selectedCatalog = catalogs[catalog]

  return (
    <a
      href={selectedCatalog.href}
      download={selectedCatalog.fileName}
      className={className}
      aria-label={selectedCatalog.ariaLabel}
      data-catalog-name={selectedCatalog.analyticsName}
      data-catalog-year={selectedCatalog.year}
      data-catalog-page-type={pageType}
    >
      {label}
    </a>
  )
}


