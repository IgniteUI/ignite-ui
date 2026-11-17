namespace IgniteUiScaffolder.Commands
{
    using System;
    using System.Windows.Input;

    /// <summary>
    /// Can execute delagete
    /// </summary>
    /// <param name="obj">Parameter</param>
    /// <returns>If can be executed</returns>
    public delegate bool CanExecuteCommandDelegate(object obj);

    /// <summary>
    /// Execute delagete
    /// </summary>
    /// <param name="obj">Parameter</param>
    public delegate void ExecuteCommandDelegate(object obj);

    /// <summary>
    /// 
    /// </summary>
    public class RelayCommand : ICommand
    {
        private ExecuteCommandDelegate execute;
        private CanExecuteCommandDelegate canExecute;

        /// <summary>
        /// 
        /// </summary>
        /// <param name="execute"></param>
        public RelayCommand(ExecuteCommandDelegate execute)
            : this(execute, null)
        {
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="execute"></param>
        /// <param name="canExecute"></param>
        public RelayCommand(ExecuteCommandDelegate execute, CanExecuteCommandDelegate canExecute)
        {
            this.execute = execute;
            this.canExecute = canExecute;
        }

        /// <summary>
        /// 
        /// </summary>
        public event EventHandler CanExecuteChanged;

        /// <summary>
        /// 
        /// </summary>
        /// <param name="parameter"></param>
        /// <returns></returns>
        public bool CanExecute(object parameter)
        {
            if (this.canExecute != null)
            {
                return this.canExecute(parameter);
            }

            return true;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="parameter"></param>
        public void Execute(object parameter)
        {
            this.execute(parameter);
        }
    }
}
