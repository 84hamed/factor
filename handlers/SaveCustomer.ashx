<%@ WebHandler Language="C#" Class="SaveCustomer" %>

using System;
using System.IO;
using System.Web;

public class SaveCustomer : IHttpHandler
{
    public void ProcessRequest(HttpContext context)
    {
        var json = new StreamReader(context.Request.InputStream).ReadToEnd();
        var path = context.Server.MapPath("~/data/customers.json");

        File.WriteAllText(path, json);
        context.Response.Write("OK");
    }

    public bool IsReusable => false;
}
