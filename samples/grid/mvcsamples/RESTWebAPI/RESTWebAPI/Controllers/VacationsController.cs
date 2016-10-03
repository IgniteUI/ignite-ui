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
    public class VacationsController : ApiController
    {
        #region Constructors
        public VacationsController()
        {
        }
        #endregion

        #region GET
        public IEnumerable<Vacation> Get(int parentid)
        {
            VacationRepository childRepository = new VacationRepository(parentid);
            return childRepository.Vacations.AsEnumerable<Vacation>();
        }

        public Vacation Get(int parentid, int id)
        {
            VacationRepository childRepository = new VacationRepository(parentid);
            return childRepository.Vacations.Find(v => v.ID == id);
        }
        #endregion GET

        #region POST
        public HttpResponseMessage Post(int parentid, IEnumerable<Vacation> vacations)
        {
            if (ModelState.IsValid)
            {
                VacationRepository childRepository = new VacationRepository(parentid);
                var product = childRepository.Vacations.FindAll(
                    v => vacations.Where<Vacation>(w => w.ID == v.ID).Count<Vacation>() > 0);
                if (product.Count() > 0)
                    throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.Conflict));

                childRepository.Create(vacations.ToList<Vacation>());

                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, vacations);
                string uri = Url.Route(null, new { id = vacations.First<Vacation>().ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion

        #region PUT
        public HttpResponseMessage Put(int parentid, int id, Vacation v)
        {
            if (ModelState.IsValid)
            {
                VacationRepository childRepository = new VacationRepository(parentid);
                if (childRepository.Update(id, v))
                    return new HttpResponseMessage(HttpStatusCode.NoContent);

                childRepository.Create(v);

                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, v);
                string uri = Url.Route(null, new { id = v.ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }

        public HttpResponseMessage Put(int parentid, [FromUri]IEnumerable<int> index, IEnumerable<Vacation> vacations)
        {
            if (ModelState.IsValid)
            {
                VacationRepository childRepository = new VacationRepository(parentid);
                List<Vacation> notFound = childRepository.Update(index.ToList<int>(), vacations.ToList<Vacation>());
                if (notFound.Count == 0)
                    return new HttpResponseMessage(HttpStatusCode.NoContent);

                childRepository.Create(notFound);

                HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created, notFound);
                string uri = Url.Route(null, new { id = notFound.First<Vacation>().ID });
                response.Headers.Location = new Uri(Request.RequestUri, uri);
                return response;

            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion

        #region DELETE
        public HttpResponseMessage Delete(int parentid, int id)
        {
            if (ModelState.IsValid)
            {
                VacationRepository childRepository = new VacationRepository(parentid);
                return Request.CreateResponse(HttpStatusCode.OK, childRepository.Delete(id));
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }

        public HttpResponseMessage Delete(int parentid, [FromUri]IEnumerable<int> index)
        {
            if (ModelState.IsValid)
            {
                VacationRepository childRepository = new VacationRepository(parentid);
                return Request.CreateResponse(HttpStatusCode.OK, childRepository.Delete(index.ToList<int>()));
            }
            throw new HttpResponseException(new HttpResponseMessage(HttpStatusCode.BadRequest));
        }
        #endregion
    }
}
