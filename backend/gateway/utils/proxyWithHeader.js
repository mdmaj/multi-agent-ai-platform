import proxy from "express-http-proxy";
import { getServiceBaseUrl } from "../../shared/serviceUrl.js";

export const proxywithHeader = (serviceAddress, envName) => {
  const serviceUrl = getServiceBaseUrl(serviceAddress, envName)
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
      if (srcReq.user) {
        proxyReqOpts.headers["x-user-id"] = srcReq.user.userId;
      }
      return proxyReqOpts;
    },
  });
};
