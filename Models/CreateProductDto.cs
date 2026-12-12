namespace SAT1.Models
{
    public class ProductVariantMatrixItemDto
    {
        public long MetalId { get; set; }
        public long CaratId { get; set; }
        public decimal PriceOverrideUSD { get; set; }
        public bool IsEnabled { get; set; } = true;
        public string? MetalName { get; set; }
        public string? CaratLabel { get; set; }
    }

    public class CreateProductDto
    {
        public string EditId { get; set; } = "";
        public string Title { get; set; } = "";
        public decimal PriceUSD { get; set; }
        public decimal MoissanitePriceUSD { get; set; } = 0m;
        public long CategoryId { get; set; }
        public long DiamondShapeId { get; set; }
        public string DiamondType { get; set; } = "Lab Grown Diamond";
        public List<string> ImageUrls { get; set; } = new();
        public List<ProductVariantMatrixItemDto> EnabledVariants { get; set; } = new();
        public Dictionary<string, decimal>? WatchMatrixPrices { get; set; }
        public Dictionary<string, bool>? WatchMatrixEnabled { get; set; }
    }
}
