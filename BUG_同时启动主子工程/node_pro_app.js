const fs = require("fs"),
    path = require("path"),
    nodeMng = require(__dir + "/lib/models/nodes/node_mng"),
    appMng = require(__dir + "/lib/models/app/app_mng"),
    nodeProAppCfgsDir = __dir + "/data/node_pro_app.json",
    {
        util
    } = require(__dir + "/core/util"),
    CommandExe = require(__dir + "/lib/services/commands/commandExe.js"),
    Conmands = require(__dir + "/lib/services/commands/command"),
    appCommandResults = require(__dir + "/lib/services/commands/APPCommandResults"),
    profilesManage = require(__dir + "/lib/services/profiles/profiles_manage"),
    externalConfigJson = profilesManage.getGlobalCache(),
    MAX_APP_AMOUNT_PER_NODE = 100;
class NodeProAppMngModel {
    constructor() {
        this.version = "", this.createDate = "", this.updateDate = "", this.nodeProAPPs = [], this.load()
    }
    async getNodeList(t) {
        var r = "";
        await nodeMng.getNodeList(tennantId, function (s, e) {
            r = e
        }), t(0, r)
    }
    async getAppList(t, r) {
        var s = this,
            e = {
                apps: []
            },
            p = {},
            d = {
                apps: []
            };
        await appMng.getAppBaseList(t, function (g, c) {
            e.apps = c
        });
        for (var n = 0; n < e.apps.length; n++) {
            if (!e.apps[n].hasOwnProperty("appId")) {
                e.apps.splice(n, 1), n--;
                continue
            }
            var o = {
                    nodeIndex: -1,
                    proIndex: -1
                },
                a = e.apps[n].appId,
                i = s.findIndexByAppId(o, a);
            if (i === !1) {
                e.apps.splice(n, 1), n--;
                continue
            }
            p = {
                nodeId: this.nodeProAPPs[o.nodeIndex].nodeId
            };
            var P = !1;
            if (await nodeMng.getNode(p, function (g, c) {
                    switch (g) {
                        case 0: {
                            p.nodeName = c.node.nodeName, P = !0;
                            break
                        }
                        default: {
                            P = !1;
                            break
                        }
                    }
                }), P === !1) {
                e.apps.splice(n, 1), n--;
                continue
            }
            for (var u = {
                    nodeId: p.nodeId,
                    nodeName: p.nodeName,
                    projectId: e.apps[n].projectId,
                    projectType: e.apps[n].projectType,
                    projectVersion: e.apps[n].projectVersion,
                    execFileName: e.apps[n].execFileName,
                    execVersion: e.apps[n].execVersion,
                    appId: e.apps[n].appId,
                    appName: e.apps[n].appName,
                    port: e.apps[n].port,
                    wsPort: e.apps[n].wsPort,
                    appDescription: e.apps[n].appDescription,
                    appDeployStatus: e.apps[n].appDeployStatus,
                    appStatus: e.apps[n].appStatus
                }, I = Object.getOwnPropertyNames(e.apps[n]), A = 0; A < I.length; A++) {
                var f = I[A],
                    h = e.apps[n][I[A]];
                u[f] = h
            }
            d.apps.push(u)
        }
        r(0, d)
    }
    async getAppListByNode(t, r) {
        var s = this,
            e = {
                apps: []
            },
            p = {
                apps: []
            };
        await appMng.getAppBaseList(function (c, v) {
            e.apps = v
        });
        for (var d = 0; d < e.apps.length; d++) {
            if (!e.apps[d].hasOwnProperty("appId")) {
                e.apps.splice(d, 1), d--;
                continue
            }
            var n = {
                    nodeIndex: -1,
                    proIndex: -1
                },
                o = e.apps[d].appId,
                a = s.findIndexByAppId(n, o);
            if (a === !1) {
                e.apps.splice(d, 1), d--;
                continue
            }
            var i = this.nodeProAPPs[n.nodeIndex].nodeId;
            if (t.nodeId === i) {
                var P = {
                        nodeId: i
                    },
                    u = !1;
                if (await nodeMng.getNode(P, function (c, v) {
                        switch (c) {
                            case 0: {
                                P.nodeName = v.node.nodeName, u = !0;
                                break
                            }
                            default: {
                                u = !1;
                                break
                            }
                        }
                    }), u === !1) {
                    e.apps.splice(d, 1), d--;
                    continue
                }
                for (var I = {
                        nodeId: P.nodeId,
                        nodeName: P.nodeName
                    }, A = Object.getOwnPropertyNames(e.apps[d]), f = 0; f < A.length; f++) {
                    var h = A[f],
                        g = e.apps[d][A[f]];
                    I[h] = g
                }
                p.apps.push(I)
            }
        }
        r(0, p)
    }
    async getApps(e, r) {
        var s = this,
            e = "",
            p = "",
            d = {
                apps: []
            };
        await appMng.getAppBaseList(function (c, v) {
            e = v
        });
        for (var n = 0; n < e.apps.length; n++) {
            if (!e.apps[n].hasOwnProperty("appId")) {
                e.apps.splice(n, 1), n--;
                continue
            }
            var o = {
                    nodeIndex: -1,
                    proIndex: -1
                },
                a = e.apps[n].appId,
                i = s.findIndexByAppId(o, a);
            if (i === !1) {
                e.apps.splice(n, 1), n--;
                continue
            }
            p = {
                nodeId: this.nodeProAPPs[o.nodeIndex].nodeId
            };
            var P = !1;
            if (await nodeMng.getNode(p, function (c, v) {
                    switch (c) {
                        case 0: {
                            p.nodeName = v.node.nodeName, P = !0;
                            break
                        }
                        default: {
                            P = !1;
                            break
                        }
                    }
                }), P === !1) {
                e.apps.splice(n, 1), n--;
                continue
            }
            for (var u = this.nodeProAPPs[o.nodeIndex].appPros[o.proIndex].projectId, I = {
                    nodeId: p.nodeId,
                    nodeName: p.nodeName,
                    projectId: u
                }, A = Object.getOwnPropertyNames(e.apps[n]), f = 0; f < A.length; f++) {
                var h = A[f],
                    g = e.apps[n][A[f]];
                I[h] = g
            }
            d.apps.push(I)
        }
        r(0, d)
    }
    async getAppsProject(t, r) {
        var s = {};
        await appMng.getAppBaseById(t.appId, function (p, d) {
            s = d
        });
        var e = {
            projectId: s.projectId,
            projectVersion: s.projectVersion
        };
        r(0, e)
    }
    async getAppsNode(t, r) {
        var s = this,
            e = "",
            p = "";
        await appMng.getAppBaseList(function (a, i) {
            e = i
        });
        for (var d = e.apps.length - 1; d >= 0; d--) {
            if (!e.apps[d].hasOwnProperty("appId")) {
                e.apps.splice(d, 1), d--;
                continue
            }
            var n = {
                    nodeIndex: -1,
                    proIndex: -1
                },
                o = e.apps[d].appId;
            if (o === t.appId) {
                s.findIndexByAppId(n, o), p = {
                    nodeId: this.nodeProAPPs[n.nodeIndex].nodeId
                }, await nodeMng.getNode(p, function (a, i) {
                    switch (a) {
                        case 0: {
                            p = i;
                            break
                        }
                        default:
                            break
                    }
                }), r(0, p);
                return
            }
        }
        r(1, "\u6CA1\u6709\u8BE5APP\u4FE1\u606F\uFF01")
    }
    async createAppsBase(t, r) {
        var s = this;
        await appMng.addAppBase(t, function (e, p) {
            switch (e) {
                case 0: {
                    s.setAppToNode(p, function (d, n) {
                        switch (d) {
                            case 0: {
                                r(0, n);
                                break
                            }
                            default: {
                                r(-1, "node and app structure write failed");
                                break
                            }
                        }
                    });
                    break
                }
                default: {
                    r(e, p);
                    break
                }
            }
        })
    }
    async modifyApps(t, r) {
        var s = this;
        await appMng.setAppBaseCfg(t, function (e, p) {
            switch (e) {
                case 0: {
                    for (var d = [], n = 0; n < p.length; n++) p[n].hasOwnProperty("isNewAdd") && p[n].isNewAdd === !0 && d.push(p[n]);
                    s.setAppToNode(d, function (o, a) {
                        switch (o) {
                            case 0: {
                                r(0, a);
                                break
                            }
                            default: {
                                r(-1, "node and app structure modify failed");
                                break
                            }
                        }
                    });
                    break
                }
                default: {
                    r(e, p);
                    break
                }
            }
        })
    }
    findNodeIdByAppId(t) {
        for (var r = 0; r < this.nodeProAPPs.length; r++) {
            var s = this.nodeProAPPs[r];
            if (s.appPros) {
                for (var e = 0; e < s.appPros.length; e++)
                    if (s.appPros[e].appId === t) return s.nodeId
            }
        }
    }
    setAppToNode(t, r) {
        for (let s = 0; s < t.length; s++) {
            let e = {
                    nodeId: "",
                    appPros: []
                },
                p = {
                    appId: t[s].appId
                },
                d = this.findIndexByNodeId(t[s].nodeId);
            d > -1 ? this.nodeProAPPs[d].appPros.push(p) : (e.nodeId = t[s].nodeId, e.appPros.push(p), this.nodeProAPPs.push(e))
        }
        this.save(), r(0, "all data write succeed")
    }
    delAppToNode(t, r, s) {
        var e = this.findIndexByNodeId(r);
        if (e > -1)
            for (var p = 0; p < this.nodeProAPPs[e].appPros.length; p++) this.nodeProAPPs[e].appPros[p].appId == t && this.nodeProAPPs[e].appPros.splice(p, 1);
        else return;
        this.save(), s(0)
    }
    async deployApps(t, r, s) {
        try {
            var e = {},
                p = !1;
            let P = new Array;
            if (r.hasOwnProperty("isUploadProject") && r.isUploadProject === !0) {
                P = await appMng.findAppInfoByProject(r.projectType, r.projectId);
                for (let u = 0; u < P.length; u++)
                    if (P[u].appDeployStatus === 0) return void s(2, "\u66F4\u65B0\u7684\u5DE5\u7A0B\u672A\u90E8\u7F72!")
            } else await appMng.getAppBaseById(r.appId, async function (u, I) {
                var A = require(__dir + "/lib/models/nginx/loadBalancer_mng.js");
                u !== 0 ? await A.getBalancer(r, function (f, h) {
                    f === 0 ? (e = h.getBalancerInfo(), p = !0) : s(1, "\u672A\u627E\u5230\u8BE5APP\uFF01")
                }) : e = I
            }), P.push(e);
            if (r.hasOwnProperty("isUploadProject") && (e.isUploadProject = r.isUploadProject), r.hasOwnProperty("isUploadProject") && r.isUploadProject && await this.getAppStructure(t, r, function (u, I) {
                    switch (u) {
                        case 0:
                            I.appTreeArr.forEach(f => {
                                f.isUploadProject = !0, P.push(f)
                            });
                            break;
                        default:
                            break
                    }
                }), p) {
                var d = require(__dir + "/lib/models/nginx/loadBalancer_mng");
                await d.getNginxCfg({
                    appId: e.appId
                }, function (u, I) {
                    if (u === 0) {
                        var A = JSON.stringify(I),
                            f = path.normalize(`${__dir}/../../../sdb/${e.tenantId}/kingnginx/${e.appId}/project`);
                        fs.existsSync(f) || fs.mkdirSync(f, {
                            recursive: !0
                        }), fs.writeFileSync(`${f}/nginxCfg.json`, A)
                    }
                });
                var n = new Conmands.deployCommand,
                    o = {
                        tenantId: e.tenantId,
                        projectId: e.appId,
                        projectVersion: "1.0.0.1",
                        execFileName: "Nginx",
                        execVersion: "1.0.0.1",
                        appId: e.appId,
                        appName: e.appName,
                        port: e.port,
                        wsPort: "0",
                        appDescription: e.appDescription,
                        appDeployStatus: 0,
                        appStatus: 0
                    };
                n.setAppId(r.appId), n.setcmdParam(o), n.nodeId = e.nodeId, n.cmdParam.solutionId = externalConfigJson.solutions.GUID, n.cmdParam.netType = e.netType, n.cmdParam.nodeIP = e.nodeIP, n.cmdParam.SSLCertificate = e.SSLCertificate, n.cmdParam.SSLKey = e.SSLKey, n.cmdParam.projectType = 10, CommandExe.AppDeploy(e.nodeId, n), s(0, {
                    cmdId: n.cmdId
                })
            } else {
                let u = new Array;
                for (let I = 0; I < P.length; I++) {
                    var a = "",
                        i = "";
                    let A = P[I],
                        f = externalConfigJson.solutions.GUID;
                    A.solutionId = f;
                    let h = externalConfigJson.solutions.solutionName;
                    A.solutionName = h, A.hasOwnProperty("debug") && A.debug === !0 ? (a = A.appId, i = A.nodeId) : (a = A.appId, i = this.findNodeIdByAppId(a));
                    var n = new Conmands.deployCommand;
                    n.setAppId(a), n.setcmdParam(A), n.cmdParam.solutionId = f, n.cmdParam.solutionName = h, A.succeed && A.fail && (n.succeed = A.succeed, n.fail = A.fail), n.cmdParam.projectType = A.projectType, CommandExe.AppDeploy(i, n), u.push({
                        cmdId: n.cmdId
                    })
                }
                s(0, u)
            }
        } catch {
            s(1, "\u90E8\u7F72\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async undeployApps(t, r) {
        try {
            var s = {},
                e = !1,
                p = "",
                d = "";
            await appMng.getAppBaseById(t.appId, async function (o, a) {
                var i = require(__dir + "/lib/models/nginx/loadBalancer_mng.js");
                o !== 0 ? await i.getBalancer(t, function (P, u) {
                    P === 0 ? (s = u.getBalancerInfo(), e = !0) : r(1, "\u672A\u627E\u5230\u8BE5APP\uFF01")
                }) : s = a
            }), e ? (p = t.appId, d = s.nodeId) : t.hasOwnProperty("debug") ? (p = t.appId, d = t.nodeId) : (p = t.appId, d = this.findNodeIdByAppId(p));
            var n = new Conmands.undeployCommand;
            n.setAppId(p), n.setNodeId = d, CommandExe.AppUndeploy(d, n), r(0, {
                cmdId: n.cmdId
            })
        } catch {
            r(1, "\u64A4\u9500\u90E8\u7F72\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async startApps(t, r) {
        try {
            var s = "",
                e = "";
            t.hasOwnProperty("debug") ? (s = t.appId, e = t.nodeId) : (s = t.appId, e = this.findNodeIdByAppId(s));
            var p = {};
            await appMng.getAppBaseById(t.appId, function (n, o) {
                n !== 0 ? r(1, "\u542F\u52A8\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01") : p = o
            });
            var d = new Conmands.startCommand;
            d.setAppId(s), d.setcmdParam(p), d.cmdParam.solutionId = t.solutionId, d.cmdParam.solutionName = t.solutionName, t.succeed && t.fail && (d.succeed = t.succeed, d.fail = t.fail), CommandExe.AppStart(e, d), r(0, {
                cmdId: d.cmdId
            })
        } catch {
            r(1, "\u542F\u52A8\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async stopApps(t, r) {
        try {
            var s = "",
                e = "";
            t.hasOwnProperty("debug") ? (s = t.appId, e = t.nodeId) : (s = t.appId, e = this.findNodeIdByAppId(s));
            var p = new Conmands.stopCommand;
            p.setAppId(s), CommandExe.AppStop(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u505C\u6B62\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async restartApps(t, r) {
        try {
            var s = "",
                e = "";
            t.hasOwnProperty("debug") ? (s = t.appId, e = t.nodeId) : (s = t.appId, e = this.findNodeIdByAppId(s));
            var p = {};
            await appMng.getAppBaseById(t.appId, function (n, o) {
                n !== 0 ? r(1, "\u91CD\u542F\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01") : p = o
            });
            var d = new Conmands.restartCommand;
            d.setAppId(s), d.setcmdParam(p), d.cmdParam.solutionId = t.solutionId, d.cmdParam.solutionName = t.solutionName, CommandExe.AppRestart(e, d), r(0, {
                cmdId: d.cmdId
            })
        } catch {
            r(1, "\u91CD\u542F\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async deleteApps(t, r) {
        try {
            let p = t.appId;
            if (!t.appId) {
                r(1, "\u5220\u9664\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            var s = this.findNodeIdByAppId(t.appId),
                e = new Conmands.deleteCommand;
            e.setAppId(p), CommandExe.AppDelete(s, e), r(0, {
                cmdId: e.cmdId
            })
        } catch {
            r(1, "\u5220\u9664\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async updateApps(t, r) {
        try {
            if (!t.projectId || !t.projectVersion) {
                r(1, "\u5220\u9664\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            var s = null;
            await appMng.getAppBaseByProjectId(t.projectId, function (e, p) {
                e === 0 && (s = p)
            }), s === null && r(-1, "\u8BE5app\u672A\u6DFB\u52A0\uFF0C\u4E0D\u9700\u8981\u66F4\u65B0\uFF01"), s.projectVersion !== t.projectVersion && await appMng.setProjectVersion({
                appId: s.projectId,
                projectVersion: t.projectVersion
            }, function (e, p) {}), await this.deployApps({
                appId: s.appId,
                solutionId: externalConfigJson.solutions.GUID,
                solutionName: externalConfigJson.solutions.solutionName,
                projectType: s.projectType
            }, function (e, p) {
                r(e, p)
            })
        } catch {
            r(1, "\u5220\u9664\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async startAppList(t, r) {
        try {
            let d = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u542F\u52A8\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var s = 0; s < t.apps.length; s++) d.push(t.apps[s].appId);
            var e = this.findNodeIdByAppId(d[0]),
                p = new Conmands.batchStartCommand;
            p.setAppId(d), CommandExe.AppDelete(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u542F\u52A8\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async stopAppList(t, r) {
        try {
            let d = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u505C\u6B62\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var s = 0; s < t.apps.length; s++) d.push(t.apps[s].appId);
            var e = this.findNodeIdByAppId(d[0]),
                p = new Conmands.batchStopCommand;
            p.setAppId(d), CommandExe.AppDelete(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u505C\u6B62\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async restartAppList(t, r) {
        try {
            let d = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u91CD\u542F\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var s = 0; s < t.apps.length; s++) d.push(t.apps[s].appId);
            var e = this.findNodeIdByAppId(d[0]),
                p = new Conmands.batchRestartCommand;
            p.setAppId(d), CommandExe.AppDelete(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u91CD\u542F\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async deployAppList(t, r) {
        try {
            var s = [];
            let o = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u90E8\u7F72\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var e = 0; e < t.apps.length; e++) o.push(t.apps[e].appId);
            var p = [];
            await appMng.getAppBaseArr(t.apps, function (a, i) {
                p = i
            });
            var d = this.findNodeIdByAppId(o[0]),
                n = new Conmands.batchDeployCommand;
            n.setAppId(o), n.setcmdParam(p), CommandExe.AppDelete(d, n), r(0, {
                cmdId: n.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u90E8\u7F72\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async undeployAppList(t, r) {
        try {
            let d = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u64A4\u9664\u90E8\u7F72\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var s = 0; s < t.apps.length; s++) d.push(t.apps[s].appId);
            var e = this.findNodeIdByAppId(d[0]),
                p = new Conmands.batchUndeployCommand;
            p.setAppId(d), CommandExe.AppDelete(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u64A4\u9664\u90E8\u7F72\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async deleteAppList(t, r) {
        try {
            let d = [];
            if (t.apps.length == 0) {
                r(1, "\u6279\u91CF\u5220\u9664\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            for (var s = 0; s < t.apps.length; s++) d.push(t.apps[s].appId);
            var e = this.findNodeIdByAppId(d[0]),
                p = new Conmands.batchDeleteCommand;
            p.setAppId(d), CommandExe.AppDelete(e, p), r(0, {
                cmdId: p.cmdId
            })
        } catch {
            r(1, "\u6279\u91CF\u5220\u9664\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async cancelCmd(t, r) {
        try {
            if (!t.cmdId) {
                r(1, "\u53D6\u6D88\u547D\u4EE4\u53C2\u6570\u7F3A\u5931\uFF01");
                return
            }
            var s = t.cmdId,
                e = CommandExe.getExecutingCommandById(s);
            if (e === null) {
                r(1, "\u8981\u53D6\u6D88\u7684\u547D\u4EE4\u4E0D\u5728\u6B63\u5728\u6267\u884C\u7684\u547D\u4EE4\u5217\u8868\u4E2D\uFF01");
                return
            }
            var p = new Conmands.cancelCommand;
            p.setAppId(e.appId), p.setCancelCmdId(e.cmdId), p.setCancelCmdType(e.cmdType), p.cmdParam = e.cmdParam, p.nodeId = e.nodeId, CommandExe.AppCancelCmd(e.nodeId, p), r(0, "\u63A5\u6536\u53D6\u6D88\u547D\u4EE4\u6210\u529F\uFF01")
        } catch {
            r(1, "\u53D6\u6D88\u547D\u4EE4\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async getAppsStatus(t, r) {
        var s = "";
        await appMng.getAppStatus(t, function (e, p) {
            e === 0 ? (s = p, r(0, s)) : r(e, p)
        })
    }
    async getAppsRes(t, r) {
        var s = "";
        await appMng.getAppsRes(t, function (e, p) {
            e === 0 ? (s = p, r(0, s)) : r(e, p)
        })
    }
    async getAppsStatusList(t) {
        var r = this,
            s = "";
        await appMng.getAllAppStatus(function (e, p) {
            s = p
        }), t(0, s)
    }
    async getCmdStatus(t, r) {
        try {
            var s = appCommandResults.getCommandResult(t.cmdId);
            s === null ? r(20802, "the cmd has not been executed") : s.status === 2 ? r(0, null) : s.status === 3 ? r(20800, s.message) : r(20803, "the cmd is in progress")
        } catch {
            r(1, "\u67E5\u8BE2\u72B6\u6001\u6307\u4EE4\u6267\u884C\u53D1\u751F\u9519\u8BEF\uFF01")
        }
    }
    async registNode(t, r) {
        await nodeMng.registNode(t, function (s, e) {
            r(s, e)
        })
    }
    async deleteNode(t, r) {
        var s = 0,
            e = "";
        if (await nodeMng.deleteNode(t, function (d, n) {
                s = d, e = n
            }), s !== 0) {
            r(s, e);
            return
        }
        t.appNameArr && t.appNameArr.length > 0 && await appMng.delApps({
            appIdArr: t.appIdArr
        }, function () {});
        for (var p = this.nodeProAPPs.length - 1; p >= 0; p--) this.nodeProAPPs[p].nodeId === t.nodeId && this.nodeProAPPs.splice(p, 1);
        this.save(), r(s, e)
    }
    findIndexByAppId(t, r) {
        for (var s = 0; s < this.nodeProAPPs.length; s++)
            if (this.nodeProAPPs[s].hasOwnProperty("nodeId") && this.nodeProAPPs[s].hasOwnProperty("appPros"))
                for (var e = 0; e < this.nodeProAPPs[s].appPros.length; e++)
                    for (var p = this.nodeProAPPs[s].appPros[e], d = Object.getOwnPropertyNames(p), n = 0; n < d.length; n++) {
                        var o = d[n],
                            a = p[d[n]];
                        if (o === "appId" && a === r) return t.nodeIndex = s, t.proIndex = e, !0
                    }
        return !1
    }
    findIndexByNodeId(t) {
        for (var r = -1, s = !1, e = 0; e < this.nodeProAPPs.length; e++)
            if (this.nodeProAPPs[e].hasOwnProperty("nodeId") && this.nodeProAPPs[e].nodeId === t) {
                r = e, s = !0;
                break
            } return r
    }
    getAppStructure(t, r, s) {
        try {
            var r = util.cloneObj(r);
            if (!r.appId) {
                s(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            var e = {},
                p = appMng.findAppBaseById(r.appId),
                d = appMng.appsBaseInfo[p].isLoadApp,
                n = "";
            d ? n = appMng.appsBaseInfo[p].appName.split(/_(?![^_]*_)/)[0] : n = appMng.appsBaseInfo[p].appName;
            var o = require(__dir + "/lib/models/nginx/loadBalancer_mng");
            e.balancerInfo = o.getBalancerByAppName(t, n), e.loadAccess = n, e.appTreeArr = [];
            for (var a = 0; a < appMng.appsBaseInfo.length; a++) {
                var i = {},
                    P = appMng.appsBaseInfo[a].isLoadApp,
                    u = "";
                if (P ? u = appMng.appsBaseInfo[a].appName.split(/_(?![^_]*_)/)[0] : u = appMng.appsBaseInfo[a].appName, n === u) {
                    Object.assign(i, appMng.appsBaseInfo[a].deepClone());
                    var I = this.findNodeIdByAppId(appMng.appsBaseInfo[a].appId);
                    i.nodeId = I, i.nodeName = nodeMng.nodeHome.nodes[nodeMng.findNode(I)].nodeName, appMng.appsBaseInfo[a].hasOwnProperty("sourceAppId") && (i.sourceAppId = appMng.appsBaseInfo[a].sourceAppId), appMng.appsBaseInfo[a].hasOwnProperty("subScript") && (i.subScript = appMng.appsBaseInfo[a].subScript), e.appTreeArr.push(i)
                }
            }
            if (r.userPermission)
                for (let f = 0; f < r.userPermission.nodes.length; f++)
                    for (let h = 0; h < e.appTreeArr.length; h++) r.userPermission.nodes[f].nodeId === e.appTreeArr[h].nodeId ? e.appTreeArr[h].isDisabled = !1 : e.appTreeArr[h].isDisabled = !0, e.appTreeArr[h].appName === n && (e.mainAppInfo = e.appTreeArr[h], e.appTreeArr.splice(h, 1), h--);
            else
                for (let f = 0; f < e.appTreeArr.length; f++) e.appTreeArr[f].appName === n && (e.mainAppInfo = e.appTreeArr[f], e.appTreeArr.splice(f, 1), f--);
            s(0, e)
        } catch {
            s(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getInformation(t, r, s) {
        try {
            var r = util.cloneObj(r);
            if (!r.appId) {
                s(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            var e = {},
                p = appMng.findAppBaseById(r.appId),
                d = appMng.appsBaseInfo[p].isLoadApp,
                n = "";
            d ? n = appMng.appsBaseInfo[p].appName.split(/_(?![^_]*_)/)[0] : n = appMng.appsBaseInfo[p].appName;
            var o = require(__dir + "/lib/models/nginx/loadBalancer_mng"),
                a = o.getBalancerByAppName(t, n);
            a ? (e.balancerInfo = a, e.loadNodeId = a.nodeId, e.loadNodeName = nodeMng.nodeHome.nodes[nodeMng.findNode(a.nodeId)].nodeName) : (e.balancerInfo = {}, e.loadNodeId = "", e.loadNodeName = ""), e.loadAccess = n, e.appTreeArr = [];
            for (var i = 0; i < appMng.appsBaseInfo.length; i++) {
                var P = {},
                    u = appMng.appsBaseInfo[i].isLoadApp,
                    I = "";
                u ? I = appMng.appsBaseInfo[i].appName.split(/_(?![^_]*_)/)[0] : I = appMng.appsBaseInfo[i].appName, n === I && appMng.appsBaseInfo[i].appId !== r.appId && (P.appId = appMng.appsBaseInfo[i].appId, P.appName = appMng.appsBaseInfo[i].appName, P.nodeId = this.findNodeIdByAppId(appMng.appsBaseInfo[i].appId), P.nodeName = nodeMng.nodeHome.nodes[nodeMng.findNode(P.nodeId)].nodeName, e.appTreeArr.push(P))
            }
            s(0, e)
        } catch {
            s(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async canDelete(t, r) {
        try {
            var s = util.cloneObj(t);
            if (!s.appId) {
                r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var e = appMng.findAppBaseById(s.appId), p = appMng.appsBaseInfo[e].appName, d = !1, n = 0; n < appMng.appsBaseInfo.length; n++) {
                var o = appMng.appsBaseInfo[n].appName.split(/_(?![^_]*_)/)[0],
                    a = appMng.appsBaseInfo[n].isLoadApp;
                if (o === p && a === !0) {
                    d = !0, r(0, !1);
                    break
                }
            }
            d || r(0, !0)
        } catch {
            r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getDisplayAppListStatus(t, r) {
        try {
            if (!t.appIds) {
                r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var s = [], e = t.appIds, p = {}, d = 0; d < e.length; d++) {
                var n = appMng.findAppBaseById(e[d]);
                n >= 0 && (p = appMng.appsBaseInfo[n], s.push({
                    appId: p.appId,
                    appDeployStatus: p.appDeployStatus,
                    appStatus: p.appStatus,
                    authState: p.authState
                }))
            }
            r(0, s)
        } catch {
            r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async uploadPerformance(t, r) {
        try {
            if (!t.performancelist) {
                r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var s = new Date().getTime(), e = t.performancelist, p = 0; p < e.length; p++) {
                e[p].timestamp = s, appMng.appPertMap.set(e[p].appId, e[p]);
                var d = appMng.findAppBaseById(e[p].appId);
                d > -1 && (appMng.appsBaseInfo[d].authState = e[p].perfData.others.authState || 0)
            }
            r(0, null)
        } catch {
            r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getPerformance(t, r) {
        try {
            if (!t.appIds) {
                r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg);
                return
            }
            for (var s = [], e = t.appIds, p = 0; p < e.length; p++) {
                var d = appMng.getAppPerfById(e[p]);
                d && s.push(d)
            }
            r(0, s)
        } catch {
            r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async getAppResourceList(t, r) {
        try {
            let s = {
                nodeProApp: [],
                appBaseArr: []
            };
            for (let e = 0; e < this.nodeProAPPs.length; e++)
                for (let p = 0; p < t.length; p++)
                    if (this.nodeProAPPs[e].nodeId === t[p]) {
                        s.nodeProApp.push(this.nodeProAPPs[e]);
                        break
                    } for (let e = 0; e < s.nodeProApp.length; e++)
                for (let p = 0; p < s.nodeProApp[e].appPros.length; p++)
                    for (let d = 0; d < appMng.appsBaseInfo.length; d++)
                        if (s.nodeProApp[e].appPros[p].appId === appMng.appsBaseInfo[d].appId) {
                            s.appBaseArr.push(appMng.appsBaseInfo[d]);
                            break
                        } r(0, s)
        } catch {
            r(errMsg.PARAM_NOT_COMPLETE.code, errMsg.PARAM_NOT_COMPLETE.msg)
        }
    }
    async _calculateAppExcessiveInfo(t) {
        let r = new Map;
        r = r.set(t.nodeId, 1);
        for (let e = 0; t.balancerInstanceArr && e < t.balancerInstanceArr.length; e++) {
            let p = t.balancerInstanceArr[e];
            r.set(p.insNodeId, r.has(p.insNodeId) ? r.get(p.insNodeId) + 1 : 1)
        }
        let s = new Map;
        for (let [e, p] of r)
            for (let d = 0; d < this.nodeProAPPs.length; d++) {
                let n = this.nodeProAPPs[d];
                if (n.nodeId === e && n.appPros.length + p > MAX_APP_AMOUNT_PER_NODE) {
                    let o = await nodeMng.getNode({
                        nodeId: e
                    }, function () {});
                    s.set(o.nodeName, n.appPros.length + p - MAX_APP_AMOUNT_PER_NODE)
                }
            }
        return s
    }
    load() {
        var t = fs.existsSync(nodeProAppCfgsDir);
        if (t !== !1) {
            var r = fs.readFileSync(nodeProAppCfgsDir).toString("utf-8"),
                s = "";
            if (r.length === 0) {
                s = nodeProAppCfgsDir + ": file data is null", logger.log("fatal", s);
                return
            }
            var e = JSON.parse(r),
                p = util.isJSON(e);
            if (p === !1) {
                s = nodeProAppCfgsDir + ": file data is not json data", logger.log("fatal", s);
                return
            }
            if (e.hasOwnProperty("version") && (this.version = e.version), e.hasOwnProperty("createDate") && (this.createDate = e.createDate), e.hasOwnProperty("updateDate") && (this.updateDate = e.updateDate), e.hasOwnProperty("nodeProAPPs"))
                for (var d = 0; d < e.nodeProAPPs.length; ++d) this.nodeProAPPs.push(e.nodeProAPPs[d])
        }
    }
    save() {
        var t = JSON.stringify(this);
        fs.writeFileSync(nodeProAppCfgsDir, t, async function (r) {
            r && logger.log("info", r)
        }), appMng.save()
    }
}
module.exports = new NodeProAppMngModel;