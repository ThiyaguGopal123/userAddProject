const cds = require('@sap/cds');
const { DELETE } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function () {

    const locationAPI = await cds.connect.to('Location_site'); // name must match the edmx file name

    // logic for the 'sync' action button.
    this.on('syncLocation', async (req) => {
        if(!req.user.is('Admin')) // returns error when the user is not the Admin
        {
            const error = new Error('Access Denied: Only Admins can sync location data.')
            error.statusCode = 403;
            throw error
        }

        try {
            const locationDataFromAPI = await locationAPI.run(SELECT.from('LocationCollection')); // entity name which is in the edmx file
            console.log('location data', locationDataFromAPI)

            if (!locationDataFromAPI || locationDataFromAPI.length === 0) {
                return req.warn('No Location Data found from API');
            }

            // final processed data
            const finalData = locationDataFromAPI.map((item) => ({
                ID: item.ID,
                ObjectID: item.ObjectID,
                Name: item.Name
            }));

            await DELETE.from('userAdd.SiteRelatedData.Location'); // <namespace in schema.cds>.<entity name in schema.cds>
            await INSERT.into('userAdd.SiteRelatedData.Location').entries(finalData);

            return req.info(`Sync Successful! Total records synced: ${finalData.length}.`)
        }
        catch (error) {
            return req.error(500, `Sync Failed: ${error.message}`);
        }
    })

    // logic for checking the DB, does the Email already exists.
    this.before('CREATE', 'userProjection', async(req)=>{

        const{UserEmail, location_ID} = req.data;

        if(!UserEmail)
        {
            return req.error('Please enter the Email, before submitting');
        }

        const exisitingUser = await await SELECT.one.from('userAdd.SiteRelatedData.User').where({UserEmail: UserEmail})
    })


})