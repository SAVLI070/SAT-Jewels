using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SAT1.Models
{
    public class CatalogItem
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string CategoryId { get; set; } = "rings"; // Foreign key to Category.Id (e.g., rings, necklaces)

        public string? Spec { get; set; } = string.Empty;

        private decimal _price;

        [Required]
        [Column("Price")]
        public decimal Price 
        { 
            get => _price; 
            set 
            { 
                _price = value; 
                if (_priceUSD == 0m) _priceUSD = value; 
            } 
        }

        private decimal _priceUSD;

        [Column("PriceUSD")]
        public decimal PriceUSD 
        { 
            get => _priceUSD > 0 ? _priceUSD : _price; 
            set 
            { 
                _priceUSD = value; 
                _price = value; 
            } 
        }

        [NotMapped]
        private decimal _moissanitePrice = 0m;

        [NotMapped]
        public decimal MoissanitePrice 
        { 
            get
            {
                if (_moissanitePrice > 0) return _moissanitePrice;
                if (!string.IsNullOrEmpty(Spec) && Spec.Contains("MoissPrice:"))
                {
                    var match = System.Text.RegularExpressions.Regex.Match(Spec, @"MoissPrice:(\d+(\.\d+)?)");
                    if (match.Success && decimal.TryParse(match.Groups[1].Value, out decimal parsed))
                    {
                        return parsed;
                    }
                }
                return Math.Round(Price * 0.55m);
            }
            set => _moissanitePrice = value; 
        }

        [NotMapped]
        public decimal MoissanitePriceUSD
        {
            get => MoissanitePrice;
            set => MoissanitePrice = value;
        }

        public string? ImageUrl { get; set; } = string.Empty;

        public string? GalleryImages { get; set; } = string.Empty; // Comma-separated multi-angle photo URLs

        public string? MetalOptions { get; set; } = string.Empty;

        public string? CaratOptions { get; set; } = string.Empty;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        [NotMapped]
        public virtual ICollection<MetalOption> MetalOptionList { get; set; } = new List<MetalOption>();

        [NotMapped]
        public virtual ICollection<CaratOption> CaratOptionList { get; set; } = new List<CaratOption>();

        [NotMapped]
        public long? DiamondShapeId { get; set; }

        [NotMapped]
        public List<ProductVariantMatrixItemDto>? Variants { get; set; } = new List<ProductVariantMatrixItemDto>();

        [NotMapped]
        public Dictionary<string, decimal>? WatchMatrixPrices { get; set; }

        [NotMapped]
        public Dictionary<string, bool>? WatchMatrixEnabled { get; set; }
    }
}
