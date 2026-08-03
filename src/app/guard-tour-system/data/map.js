import overview from './pages/overview'
import analytics from './pages/analytics'
import dispatcher from './pages/dispatcher'
import gpsTracker from './pages/gps-tracker'
import invoicer from './pages/invoicer'
import messenger from './pages/messenger'
import parkingManager from './pages/parking-manager'
import payroll from './pages/payroll'
import reporting from './pages/reporting'
import scheduler from './pages/scheduler'
import timeClock from './pages/timeclock'
import vehiclePatrol from './pages/vehicle-patrol'
import visitorManager from './pages/visitor-manager'
import assetsManager from './pages/assets-management'
import docSign from './pages/docSign'
import branchManager from './pages/branch-manager'

const dataMap = {
    'overview': overview,
    'analytics': analytics,
    'dispatcher': dispatcher,
    'tracker': gpsTracker,
    'invoicer': invoicer,
    'messenger': messenger,
    'parking': parkingManager,
    'payroll': payroll,
    'reporting': reporting,
    'scheduler': scheduler,
    'timeclock': timeClock,
    'vehicle': vehiclePatrol,
    'visitor': visitorManager,
    'asset-management': assetsManager,
    'docSign': docSign,
    'branch-manager': branchManager,
}

export default dataMap