using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Controllers;
using RESTWebAPI.Models;

namespace RESTWebAPI.Controllers
{
    public class EmployeesController : ApiController
    {
        #region Members
        private readonly EmployeeRepository repository;
        #endregion Members

        #region Constructors
        public EmployeesController()
            : this(new EmployeeRepository())
        {
        }

        public EmployeesController(EmployeeRepository repository)
        {
            this.repository = repository;
        }
        #endregion

        #region GET
        // GET /api/products
        public IEnumerable<Employee> Get(int? dbdepth)
        {
            if (dbdepth == 0)
                return this.repository.Employees.AsEnumerable<Employee>();
            this.repository.LoadChildren();
            return this.repository.Employees.AsEnumerable<Employee>(); ;
        }
        #endregion GET

        #region POST
        public HttpResponseMessage Post(IEnumerable<Employee> employees)
        {
            if (ModelState.IsValid)
            {
                var product = this.repository.Employees.FindAll(
                    p => employees.Where<Employee>(o => o.ID == p.ID).Count<Employee>() > 0);
                if (product.Count() > 0)
                    throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.Conflict));

                this.repository.Create(employees.ToList<Employee>());

                // create response
                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, employees);
                // 201 Created should also return the location of the new resource.
                // As we are creating more than one we'll only add the location of the first.
                string uri = Url.Route(null, new { id = employees.First<Employee>().ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion

        #region PUT
        // PUT /api/products/5
        public HttpResponseMessage Put(int id, Employee pr)
        {
            if (ModelState.IsValid)
            {
                if (this.repository.Update(id, pr))
                    /* Alternatively the response can be
                     * 200 OK if update was enacted correctly (same as 204 No Content)
                     * The response does not have to include a representation of the entity updated
                    return new HttpResponseMessage(HttpStatusCode.OK);
                     */
                    return new HttpResponseMessage(HttpStatusCode.NoContent);

                // if resource is not found it should be created
                this.repository.Create(pr);

                // create response
                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, pr);
                // 201 Created should also return the location of the new resource.
                string uri = Url.Route(null, new { id = pr.ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }

        // PUT /api/products/?ID=5&ID=6&ID=7
        public HttpResponseMessage Put([FromUri]IEnumerable<int> index, IEnumerable<Employee> products)
        {
            if (ModelState.IsValid)
            {
                List<Employee> notFound = this.repository.Update(index.ToList<int>(), products.ToList<Employee>());
                if (notFound.Count == 0)
                    /* Alternatively the response can be
                     * 200 OK if update was enacted correctly (same as 204 No Content)
                     * The response does not have to include a representation of the entity updated
                    return new HttpResponseMessage(HttpStatusCode.OK);
                     */
                    return new HttpResponseMessage(HttpStatusCode.NoContent);

                // resources which are not found should be created
                this.repository.Create(notFound);

                // create response
                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, notFound);
                // 201 Created should also return the location of the new resource.
                // As we are creating more than one we'll only add the location of the first.
                string uri = Url.Route(null, new { id = notFound.First<Employee>().ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;

            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion

        #region DELETE
        // DELETE /api/products/5
        public HttpResponseMessage Delete(int id)
        {
            if (ModelState.IsValid)
            {
                return Request.CreateResponse(HttpStatusCode.OK, this.repository.Delete(id));
                /* Alternatively Delete can also return 
                 * 202 Accepted if the delete action is accepted but not enacted
                 * 204 No Content if the delete action has been enacted but the response does not include the deleted entity(s)
                return Request.CreateResponse(HttpStatusCode.NoContent);
                return Request.CreateResponse(HttpStatusCode.Accepted);
                */
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }

        // DELETE /api/products/?id=5&id=6&id=7
        // FromUri attribute is mandatory for MVC4 RC because the parameter is a complex type
        // and by default is taken from the request body
        public HttpResponseMessage Delete([FromUri]IEnumerable<int> index)
        {
            if (ModelState.IsValid)
            {
                return Request.CreateResponse(HttpStatusCode.OK, this.repository.Delete(index.ToList<int>()));
                /* Alternatively Delete can also return 
                 * 202 Accepted if the delete action is accepted but not enacted
                 * 204 No Content if the delete action has been enacted but the response does not include the deleted entity(s)
                return Request.CreateResponse(HttpStatusCode.NoContent);
                return Request.CreateResponse(HttpStatusCode.Accepted);
                */
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion
    }
}
