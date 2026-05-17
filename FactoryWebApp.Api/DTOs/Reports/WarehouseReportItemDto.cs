namespace FactoryWebApp.Api.DTOs.Reports
{
    public class WarehouseReportItemDto
    {
        public int PartId { get; set; }
        public string PartName { get; set; } = string.Empty;
        public string CategoryName { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}
