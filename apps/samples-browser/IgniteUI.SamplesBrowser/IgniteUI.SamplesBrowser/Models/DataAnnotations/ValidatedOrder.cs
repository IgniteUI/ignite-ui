using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace IgniteUI.SamplesBrowser.Models.DataAnnotations
{
    public class ValidatedOrder
    {
        [Required(ErrorMessage = "$$(order_ship_select)")]       
        public DateTime? OrderShipDate { get; set; }

		[Required(ErrorMessage = "$$(order_due_date)")]
        public DateTime? OrderDueDate { get; set; }

        [Required(ErrorMessage = "$$(customer_required)")]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "$$(name_length)")]
        public string CustomerName { get; set; }

        [Required(ErrorMessage = "$$(select_ship)")]
        public string ShipMethod { get; set; }

        public List<SelectListItem> ShipMethodList { get; set; }

        [Required(ErrorMessage = "$$(provide_phone)")]
        public string ContactPhoneNumber { get; set; }

        [Required(ErrorMessage = "$$(advance_filled)")]
        [Range(0, 100, ErrorMessage = "$$(advance_range)")]
        public double AdvancePaymentAmount { get; set; }

        [Required(ErrorMessage = "$$(email_required)")]
        [RegularExpression("^[_a-z0-9-]+(.[_a-z0-9-]+)*@[a-z0-9-]+(.[a-z0-9-]+)*(.[a-z]{2,4})$", ErrorMessage = "$$(email_valid)")]
        public string ContactEmail { get; set; }

        [Required(ErrorMessage = "$$(size_required)")]
        public bool isBig { get; set; }
    }
}