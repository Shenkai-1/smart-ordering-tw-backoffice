using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SmartOrdering.BackOffice.Pages.Reports.Demos
{
    public class IndexModel : PageModel
    {
        public void OnGet()
        {
        }
        public FileResult OnGetGenerateReport()
        {
            // T?o client k?t n?i ??n JSReport API
            // var client = new RestClient("http://localhost:5488/api/report");
            //
            // // T?o y�u c?u
            // var request = new RestRequest(); // Kh�ng c?n Method trong constructor
            // request.Method = RestSharp.Method.Post;   // ??t HTTP Method ri�ng
            // request.AddHeader("Content-Type", "application/json");
            //
            // // D? li?u c?u h�nh b�o c�o
            // request.AddJsonBody(new
            // {
            //     template = new { name = "SmartOrdering" }, // T�n template trong JSReport Studio
            //     data = new
            //     {
            //         // D? li?u cho b�o c�o
            //         OrderId = 12345,
            //         CustomerName = "John Doe",
            //         TotalAmount = 500.00
            //     }
            // });
            //
            // // G?i y�u c?u t?i API c?a JSReport
            // var response = client.Execute(request); // Th?c thi y�u c?u
            //
            // // Tr? v? file PDF
            // return File(response.RawBytes, "application/pdf", "SmartOrderingReport.pdf");
            return null;
        }
    }
}
