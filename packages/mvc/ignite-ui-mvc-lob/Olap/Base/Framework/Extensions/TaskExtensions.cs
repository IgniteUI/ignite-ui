using System;
#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap
{
    public static class TaskExtensions
    {
        public static Task<TResult> ContinueWithTask<TResult>(this Task task, Func<Task, Task<TResult>> continuationFunction)
        {
            TaskCompletionSource<TResult> tcs = new TaskCompletionSource<TResult>();
            task.ContinueWith(
                t =>
                {
                    if (t.Exception == null)
                    {
                        try
                        {
                            continuationFunction(t).ContinueWith(
                                t1 =>
                                {
                                    if (t1.Exception == null)
                                    {
                                        tcs.SetResult(t1.Result);
                                        return;
                                    }

                                    tcs.SetException(t1.Exception);
                                });
                        }
                        catch (Exception e_)
                        {
                            Exception exception;
#if TINYCLR
                            //WORKAROUND: translator can't translate captured exceptions properly
                            exception = (Exception)Script.Literal(@"e_");
                            Script.Literal("console.log(e_)");
#else
                            exception = e_;
#endif
                            tcs.SetException(exception);
                        }
                    }
                    else
                    {
                        tcs.SetException(t.Exception);
                    }
                });
            return tcs.Task;
        }

        public static Task<TResult2> ContinueWithTask<TResult1, TResult2>(this Task<TResult1> task, Func<Task<TResult1>, Task<TResult2>> continuationFunction)
        {
            return task.ContinueWithTask<TResult2>((t) => continuationFunction((Task<TResult1>)t));
        }
    }
}