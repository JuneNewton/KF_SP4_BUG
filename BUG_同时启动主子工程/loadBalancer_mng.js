const fs = require("fs"),
    nginxConfigData = __dir + "/data/nginx_manage.json",
    {
        util
    } = require(__dir + "/core/util"),
    errMsg = require(__dir + "/lib/config/state/error-message");
var BalancerModel = require("./balancer_model.js"),
    NodeMngModel = require("../nodes/node_mng");
const enums = require(__dir + "/lib/services/common/public");
class LoadBalancerMng {
    constructor() {
        this.version = "", this.createDate = "", this.updateDate = "", this.balancerArr = [], this.init()
    }
    init() {
        this.loadData()
    }
    loadData() {
        var r = fs.existsSync(nginxConfigData);
        if (r !== !1) {
            var e = fs.readFileSync(nginxConfigData).toString("utf-8"),
                t = "";
            if (e.length === 0) {
                t = serviceFindData + ": file data is not json data", logger.log("fatal", t);
                return
            }
            var n = JSON.parse(e),
                o = util.isJSON(n);
            if (o === !1) {
                t = serviceFindData + ": file data is not json data", logger.log("fatal", t);
                return
            }
            this.jsonToObject(n)
        }
    }
    async addBalancer(r, e) {
        try {
            var r = util.cloneObj(r);
            if (!r.name) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            if (-1 < this.findBalancerByName(r.tenantId, r.name)) {
                e(-1, "\u8BE5\u8D1F\u8F7D\u5747\u8861\u5668\u540D\u79F0\u5DF2\u5B58\u5728");
                return
            }
            r.appName = r.name, r.netType = r.httpType;
            var t = r.nodeId,
                n = NodeMngModel.findNode(t),
                o = NodeMngModel.nodeHome.nodes[n];
            r.tenantId = r.tenantId, r.nodeName = o.nodeName, r.nodeIP = o.publicAddress;
            var a = new BalancerModel;
            r.hasOwnProperty("tenantId") && a.setTenantId(r.tenantId), r.hasOwnProperty("appId") && a.setAppId(r.appId), r.hasOwnProperty("appName") && a.setAppName(r.appName), r.hasOwnProperty("nodeId") && a.setNodeId(r.nodeId), r.hasOwnProperty("nodeIP") && (a.setNodeIP(r.nodeIP), a.getNginxConfigModel().getServer().setServerName(r.nodeIP)), r.hasOwnProperty("port") && (a.setPort(r.port), a.getNginxConfigModel().getServer().setListenPort(r.port)), r.hasOwnProperty("description") && a.setAppDescription(r.description), r.hasOwnProperty("netType") && (a.setNetType(r.netType), a.getNginxConfigModel().setNetType(r.netType)), r.hasOwnProperty("SSLCertificate") && a.setSSLCertificate(r.SSLCertificate), r.hasOwnProperty("SSLKey") && a.setSSLKey(r.SSLKey), r.hasOwnProperty("appStatus") && a.setAppStatus(r.appStatus), this.balancerArr.push(a), this.updateDate = new Date, this.saveData(), e(0, a)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async modifyBalancer(r, e) {
        try {
            var r = util.cloneObj(r);
            if (!r.appId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            if (-1 < this.findBalancerByName(r.tenantId, r.name, r.appId)) {
                e(-1, "\u8BE5\u8D1F\u8F7D\u5747\u8861\u5668\u540D\u79F0\u5DF2\u5B58\u5728");
                return
            }
            for (var t = 0; t < this.balancerArr.length; t++)
                if (r.appId === this.balancerArr[t].appId) {
                    r.appName = r.name, r.netType = r.httpType;
                    var n = r.nodeId,
                        o = NodeMngModel.findNode(n),
                        a = NodeMngModel.nodeHome.nodes[o];
                    r.nodeName = a.nodeName, r.nodeIP = a.publicAddress;
                    var s = this.balancerArr[t];
                    r.hasOwnProperty("tenantId") && s.setTenantId(r.tenantId), r.hasOwnProperty("appName") && s.setAppName(r.appName), r.hasOwnProperty("nodeId") && s.setNodeId(r.nodeId), r.hasOwnProperty("nodeIP") && (s.setNodeIP(r.nodeIP), s.getNginxConfigModel().getServer().setServerName(r.nodeIP)), r.hasOwnProperty("port") && (s.setPort(r.port), s.getNginxConfigModel().getServer().setListenPort(r.port)), r.hasOwnProperty("description") && s.setAppDescription(r.description), r.hasOwnProperty("netType") && (s.setNetType(r.netType), s.getNginxConfigModel().setNetType(r.netType)), r.hasOwnProperty("SSLCertificate") && s.setSSLCertificate(r.SSLCertificate), r.hasOwnProperty("SSLKey") && s.setSSLKey(r.SSLKey), r.hasOwnProperty("appStatus") && s.setAppStatus(r.appStatus), this.saveData();
                    break
                } this.updateDate = new Date, e(0, null)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async modifyNodeAddress(r, e) {
        try {
            if (!r.hasOwnProperty("oldAddress") || !r.hasOwnProperty("newAddress") || !r.hasOwnProperty("oldPublicAddress") || !r.hasOwnProperty("newPublicAddress")) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            r.oldAddress === r.newAddress && r.oldPublicAddress === r.newPublicAddress && e(0, null);
            for (var t = 0; t < this.balancerArr.length; t++) this.balancerArr[t].modifyNodeAddress(r);
            this.saveData(), e(0, null)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getBalancerInfoList(r, e) {
        try {
            var t = [];
            let o = this.balancerArr.filter(a => a.tenantId === r);
            for (var n = 0; n < o.length; n++) t.push(o[n].getBalancerInfo());
            e(0, t)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async addApp(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.loadBalancerId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var n = 0; n < this.balancerArr.length; n++) {
                var o = this.balancerArr[n].appId;
                if (t.loadBalancerId === o) {
                    var a = this.balancerArr[n].nginxConfigModel,
                        s = this.configRegisterFunc(t);
                    a.addUpstream(s.upstreamArray[0]), a.addLocation(s.server.locationArray[0]);
                    break
                }
            }
            this.updateDate = new Date, this.saveData(), e(0, null)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async modifyApp(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.loadBalancerId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var n = 0; n < this.balancerArr.length; n++) {
                var o = this.balancerArr[n];
                if (t.loadBalancerId === o.appId) {
                    var a = o.nginxConfigModel;
                    a.removeUpstream(t.appName);
                    var s = this.configRegisterFunc(t);
                    a.addUpstream(s.upstreamArray[0]);
                    break
                }
            }
            this.updateDate = new Date, this.saveData(), e(0, null)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getBalancer(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.appId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var n = 0; n < this.balancerArr.length; n++) {
                var o = this.balancerArr[n].appId;
                if (t.appId === o) {
                    var a = this.balancerArr[n];
                    return e && e(0, a), a
                }
            }
            return e && e(1, errMsg.BALANCER_NOTFIND), {}
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getNginxCfg(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.appId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var n = !1, o = 0; o < this.balancerArr.length; o++) {
                var a = this.balancerArr[o].appId;
                if (t.appId === a) {
                    var s = this.balancerArr[o].nginxConfigModel,
                        i = s.objectToJson();
                    i.netType === enums.enumNetType.APP_NET_TYPE_HTTPS && (i.SSLCertificate = this.balancerArr[o].SSLCertificate.match(/[^\/]+$/)[0], i.SSLKey = this.balancerArr[o].SSLKey.match(/[^\/]+$/)[0]), e(0, i), n = !0;
                    break
                }
            }
            n || e(1, errMsg.BALANCER_NOTFIND)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getAppStructure(r, e, t) {
        try {
            var n = util.cloneObj(e);
            if (!n.appId) {
                t(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var o = !1, a = [], s = 0; s < this.balancerArr.length; s++) {
                var i = this.balancerArr[s].appId;
                if (n.appId === i) {
                    for (var A = this.balancerArr[s].nginxConfigModel.upstreamArray.length, v = 0; v < A; v++) {
                        var h = {
                            appName: "",
                            loadAppArr: []
                        };
                        h.appName = this.balancerArr[s].nginxConfigModel.upstreamArray[v].name;
                        var N = require("../app/app_mng"),
                            p = [];
                        N.getAppBaseList(r, function (y, c) {
                            p = c
                        });
                        for (var d = 0; d < p.length; d++) {
                            var P = {},
                                T = p[d].isLoadApp,
                                f = "";
                            if (T ? f = p[d].appName.split(/_(?![^_]*_)/)[0] : f = p[d].appName, h.appName === f) {
                                P.appName = p[d].appName, P.appPort = p[d].port, P.appDeployStatus = p[d].appDeployStatus, P.appStatus = p[d].appStatus;
                                var O = require("../node_pro_app"),
                                    _ = O.findNodeIdByAppId(p[d].appId);
                                P.loadNodeName = NodeMngModel.nodeHome.nodes[NodeMngModel.findNode(_)].nodeName, h.loadAppArr.push(P)
                            }
                        }
                        a.push(h)
                    }
                    o = !0
                }
            }
            t(0, a), o || t(1, errMsg.BALANCER_NOTFIND)
        } catch {
            t(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async removeBalancer(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.appId) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var n = !1, o = 0; o < this.balancerArr.length; o++) {
                var a = this.balancerArr[o].appId;
                if (t.appId === a) {
                    this.balancerArr.splice(o, 1), this.updateDate = new Date, this.saveData(), e(0, null), n = !0;
                    break
                }
            }
            n || e(1, errMsg.BALANCER_NOTFIND)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async deleteLoadApp(r, e) {
        try {
            var t = util.cloneObj(r);
            if (!t.appName) {
                e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            var n = !1,
                o = t.isLoadApp,
                a = "";
            o ? a = t.appName.split(/_(?![^_]*_)/)[0] : a = t.appName;
            for (var s = 0; s < this.balancerArr.length; s++) {
                for (var i = this.balancerArr[s].nginxConfigModel.upstreamArray, A = 0; A < i.length; A++) {
                    var v = i[A].name;
                    if (v === a) {
                        for (var h = 0; h < i[A].serverArray.length; h++) {
                            var N = i[A].serverArray[h].serverFlag.split(":")[1];
                            if (N === t.appPort) {
                                i[A].serverArray.splice(h, 1), n = !0;
                                break
                            }
                        }
                        if (i[A].serverArray.length === 0) {
                            i.splice(A, 1);
                            for (var p = this.balancerArr[s].nginxConfigModel.server.locationArray, d = 0; d < p.length; d++) {
                                var P = p[d].proxyPass;
                                if (P === a) {
                                    p.splice(d, 1), n = !0;
                                    break
                                }
                            }
                        }
                    } else if (n) break
                }
                if (n) break
            }
            this.updateDate = new Date, this.saveData(), e(0, null)
        } catch {
            e(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    getBalancerByAppName(r, e) {
        for (var t = 0; t < this.balancerArr.length; t++)
            if (this.balancerArr[t].tenantId === r)
                for (var n = this.balancerArr[t].nginxConfigModel.server.locationArray, o = 0; o < n.length; o++) {
                    var a = n[o].proxyPass;
                    if (e === a) {
                        var s = this.balancerArr[t].getBalancerInfo();
                        return s
                    }
                }
    }
    findBalancerByName(r, e, t) {
        let n = -1;
        for (let o = 0; o < this.balancerArr.length; ++o) {
            let a = this.balancerArr[o];
            if (a.tenantId !== r) continue;
            let s = a.appName,
                i = a.appId;
            if (s === e && i !== t) {
                n = o;
                break
            }
        }
        return n
    }
    async clearBalaner(r) {}
    configurationFunc(r) {
        var e = {
            appId: r.appId,
            appName: r.name,
            nodeId: r.nodeId,
            port: r.port,
            appDescription: r.description,
            netType: r.httpType,
            SSLCertificate: r.SSLCertificate,
            SSLKey: r.SSLKey,
            appStatus: r.appStatus,
            nginxConfigModel: {
                netType: r.httpType,
                upstreamArray: [],
                server: {
                    listen: r.port,
                    server_name: r.nodeAddress,
                    locationArray: []
                }
            }
        };
        return e
    }
    configRegisterFunc(r) {
        var e = {
                upstreamArray: [],
                server: {
                    locationArray: []
                }
            },
            t = {
                name: r.appName,
                serverArray: []
            },
            n = NodeMngModel.nodeHome.nodes[NodeMngModel.findNode(r.nodeId)].nodeName,
            o = {
                insNodeId: r.nodeId,
                insNodeName: `${n}.${r.appName}`,
                insPort: r.port
            };
        r.balancerInstanceArr.unshift(o);
        for (var a = 0; a < r.balancerInstanceArr.length; a++) {
            var n = r.balancerInstanceArr[a].insNodeName.split(".")[0],
                s = NodeMngModel.nodeHome.nodes[NodeMngModel.findNodeByName(r.tenantId, n)].address;
            t.serverArray.push({
                serverFlag: `${s}:${r.balancerInstanceArr[a].insPort}`
            })
        }
        e.upstreamArray.push(t);
        var i = {
            lName: `location /${r.appName}/`,
            proxy_pass: r.appName
        };
        return e.server.locationArray.push(i), e
    }
    saveData() {
        var r = this.objectToJson(),
            e = JSON.stringify(r);
        fs.writeFileSync(nginxConfigData, e)
    }
    objectToJson() {
        var r = {};
        r.version = this.version, r.createDate = this.createDate, r.updateDate = this.updateDate, r.balancerArr = [];
        for (var e = 0; e < this.balancerArr.length; e++) r.balancerArr.push(this.balancerArr[e].objectToJson());
        return r
    }
    jsonToObject(r) {
        var e = r;
        util.isJsonString(e) && (e = JSON.parse(e)), this.version = e.version, this.createDate = e.createDate, this.updateDate = e.updateDate, this.balancerArr = [];
        for (var t = 0; t < e.balancerArr.length; t++) {
            var n = new BalancerModel;
            n.jsonToObject(e.balancerArr[t]), this.balancerArr.push(n)
        }
        return this
    }
}
module.exports = new LoadBalancerMng;