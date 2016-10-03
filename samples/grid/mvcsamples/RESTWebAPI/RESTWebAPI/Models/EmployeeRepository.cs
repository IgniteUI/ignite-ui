using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Newtonsoft.Json;

namespace RESTWebAPI.Models
{
    public class EmployeeRepository
    {
        #region Properties
        public List<Employee> Employees { get; set; }
        #endregion Properties

        #region Members
        private EmployeesEntities entities;
        #endregion Members

        #region Constructors
        public EmployeeRepository()
        {
            this.Employees = new List<Employee>();
            this.Load();
        }
        #endregion

        #region Methods
        private void Load()
        {
            this.entities = new EmployeesEntities();
            foreach (EmployeeEntity e in this.entities.Employees)
                this.Employees.Add(new Employee(e));
        }

        public void LoadChildren()
        {
            foreach (EmployeeEntity ee in this.entities.Employees)
                this.Employees.Find(e => e.ID == ee.ID).AddChildren(ee);
        }

        public void Create(Employee employee)
        {
            List<Employee> list = new List<Employee>();
            list.Add(employee);
            Create(list);
        }

        public void Create(List<Employee> employees)
        {
            this.Employees.AddRange(employees);
            // update source
            foreach (Employee e in employees)
            {
                EmployeeEntity ee = EmployeeEntity.CreateEmployee(e.ID, e.Name, e.Age);
                this.entities.Employees.AddObject(ee);
            }
            entities.SaveChanges();
        }

        public bool Update(int id, Employee employee)
        {
            List<int> ids = new List<int>();
            ids.Add(id);
            List<Employee> employees = new List<Employee>();
            employees.Add(employee);
            return Update(ids, employees).Count == 0;
        }

        public List<Employee> Update(List<int> ids, List<Employee> employees)
        {
            List<Employee> updated = this.Employees.FindAll(e => ids.Contains<int>(e.ID));
            List<Employee> notFound = employees.Where<Employee>(e => updated.Find(f => f.ID == e.ID) == null).ToList<Employee>();

            foreach (Employee eOld in updated)
            {
                Employee eNew = employees.Find(e => e.ID == eOld.ID);
                eOld.Name = eNew.Name;
                eOld.Age = eNew.Age;
            }

            // update source
            IQueryable<EmployeeEntity> updatedEnt = entities.Employees.Where<EmployeeEntity>(e => ids.Contains<int>(e.ID));

            foreach (EmployeeEntity eeOld in updatedEnt)
            {
                Employee eNew = employees.Find(e => e.ID == eeOld.ID);
                eeOld.Name = eNew.Name;
                eeOld.Age = eeOld.Age;
            }
            entities.SaveChanges();

            return notFound;
        }

        public Employee Delete(int id)
        {
            List<int> list = new List<int>();
            list.Add(id);
            return Delete(list).First<Employee>();
        }

        public IEnumerable<Employee> Delete(List<int> ids)
        {
            List<Employee> employeesToRemove = this.Employees.FindAll(e => ids.Contains<int>(e.ID));
            this.Employees.RemoveAll(e => ids.Contains<int>(e.ID));
            // update source
            var emp = entities.Employees.Where<EmployeeEntity>(e => ids.Contains<int>(e.ID));
            foreach (EmployeeEntity ee in emp)
                entities.Employees.DeleteObject(ee);
            entities.SaveChanges();

            return employeesToRemove;
        }
        #endregion Methods
    }

    public class Employee
    {
        public int ID { get; set; }
        public string Name { get; set; }
        public int Age { get; set; }
        public List<Vacation> Vacations { get; set; }

        public Employee()
        {

        }

        public Employee(EmployeeEntity ee)
        {
            this.ID = ee.ID;
            this.Name = ee.Name;
            this.Age = ee.Age;
            this.Vacations = new List<Vacation>();
        }

        public void AddChildren(EmployeeEntity ee)
        {
            this.Vacations = new List<Vacation>();
            foreach (VacationEntity ve in ee.Vacations)
            {
                Vacations.Add(new Vacation(ve));
            }
        }
    }

    public class VacationRepository
    {
        #region Properties
        public List<Vacation> Vacations { get; set; }
        #endregion Properties

        #region Members
        private int parentID;
        private EmployeesEntities entities;
        #endregion Members

        #region Constructors
        public VacationRepository(int parentID)
        {
            this.Vacations = new List<Vacation>();
            this.parentID = parentID;
            this.Load();
        }
        #endregion

        #region Methods
        private void Load()
        {
            this.entities = new EmployeesEntities();;
            foreach (VacationEntity ve in this.entities.Employees.First<EmployeeEntity>(e => e.ID == this.parentID).Vacations)
                this.Vacations.Add(new Vacation(ve));
        }

        public void Create(Vacation vacation)
        {
            List<Vacation> list = new List<Vacation>();
            list.Add(vacation);
            Create(list);
        }

        public void Create(List<Vacation> vacations)
        {
            this.Vacations.AddRange(vacations);
            // update source
            foreach (Vacation v in vacations)
            {
                VacationEntity ve = VacationEntity.CreateVacation(v.ID, this.parentID, v.From, v.To);
                this.entities.Vacations.AddObject(ve);
            }
            entities.SaveChanges();
        }

        public bool Update(int id, Vacation employee)
        {
            List<int> ids = new List<int>();
            ids.Add(id);
            List<Vacation> employees = new List<Vacation>();
            employees.Add(employee);
            return Update(ids, employees).Count == 0;
        }

        public List<Vacation> Update(List<int> ids, List<Vacation> vacations)
        {
            List<Vacation> updated = this.Vacations.FindAll(v => ids.Contains<int>(v.ID));
            List<Vacation> notFound = vacations.Where<Vacation>(v => updated.Find(w => w.ID == v.ID) == null).ToList<Vacation>();

            foreach (Vacation vOld in updated)
            {
                Vacation vNew = vacations.Find(v => v.ID == vOld.ID);
                vOld.From = vNew.From;
                vOld.To = vNew.To;
            }

            // update source
            IQueryable<VacationEntity> updatedVac = entities.Vacations.Where<VacationEntity>(v => ids.Contains<int>(v.ID));

            foreach (VacationEntity veOld in updatedVac)
            {
                Vacation vNew = vacations.Find(v => v.ID == veOld.ID);
                veOld.From = vNew.From;
                veOld.To = vNew.To;
            }
            entities.SaveChanges();

            return notFound;
        }

        public Vacation Delete(int id)
        {
            List<int> list = new List<int>();
            list.Add(id);
            return Delete(list).First<Vacation>();
        }

        public IEnumerable<Vacation> Delete(List<int> ids)
        {
            List<Vacation> vacationsToRemove = this.Vacations.FindAll(v => ids.Contains<int>(v.ID));
            this.Vacations.RemoveAll(e => ids.Contains<int>(e.ID));
            // update source
            var emp = entities.Vacations.Where<VacationEntity>(ve => ids.Contains<int>(ve.ID));
            foreach (VacationEntity ve in emp)
                entities.Vacations.DeleteObject(ve);
            entities.SaveChanges();

            return vacationsToRemove;
        }
        #endregion Methods
    }

    public class Vacation
    {
        public int ID { get; set; }
        public int EmployeeID { get; set; }
        public DateTime From { get; set; }
        public DateTime To { get; set; }

        public Vacation()
        {

        }

        public Vacation(VacationEntity ve)
        {
            this.ID = ve.ID;
            this.EmployeeID = ve.EmployeeID;
            this.From = ve.From;
            this.To = ve.To;
        }
    }
}