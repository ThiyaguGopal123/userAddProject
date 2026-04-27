using { userAdd.SiteRelatedData as db } from '../db/schema';

service userAddService @(requires: 'authenticated-user') {
// service userAddService {

    @(restrict: [
        {grant: 'READ', to: 'Viewer'},
        {grant: '*', to: 'Admin'}
    ])
    entity locationProjection as projection on db.Location;
    // entity userProjection as projection on db.User;

    @(requires: 'Admin')
    action syncLocation() returns String;

}
