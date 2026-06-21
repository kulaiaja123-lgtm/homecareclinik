import { services, getServiceBySlug } from "@/content/services";
import { NotFoundError } from "@/lib/api/errors";

/**
 * Service catalog service — mirrors static content for API access
 */
class ServiceCatalogService {
  async findAll() {
    return services.map(({ slug, title, shortDescription, icon, pricing }) => ({
      slug,
      title,
      shortDescription,
      icon,
      pricing: pricing.map((p) => ({ ...p, price: `Rp ${p.price.toLocaleString("id-ID")}` })),
    }));
  }

  async findBySlug(slug: string) {
    const service = getServiceBySlug(slug);
    if (!service) throw new NotFoundError("Service", slug);
    return service;
  }
}

export const serviceCatalogService = new ServiceCatalogService();
