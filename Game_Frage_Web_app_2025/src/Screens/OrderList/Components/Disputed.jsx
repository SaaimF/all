import React, { useState } from 'react';
import DisputedChat from './DisputedChat';
import UserDetails from './UserDetails';
import CompletedOrder from './CompletedOrder'

const Disputed = ({ setSelectedModal, selectedId, selectedDisputeId }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [userType, setUserType] = React.useState(null);
    const [completeOrder, setCompletedOrder] = React.useState(false)
    const handleOpen = () => setIsOpen(true);
    const [isConfirmed, setIsConfirmed] = React.useState(false);
    const [userId, setUserId] = useState(null)

    // console.log("selectedDisputeId", selectedDisputeId);

    return (
        <main className="bg-darkblues p-4 md:p-6 rounded-lg text-white font-rubik">
            {/* Header */}
            <div className="border-b border-[#F4F4F47D] flex items-center md:pb-4 pb-2 md:gap-6 gap-2">
                <button onClick={() => { setSelectedModal(null) }} className="heading4 font-inter text-whiteSmoke font-medium cursor-pointer ">&larr;</button>
                <p className="text-xl font-semibold text-frenchGray">Dispute</p>
            </div>

            {
                isConfirmed ?
                    <UserDetails userId={userId} setCompletedOrder={setCompletedOrder} setIsConfirmed={setIsConfirmed} selectedDisputeId={selectedDisputeId} />
                    :
                    completeOrder ?
                        <CompletedOrder />
                        :
                        <DisputedChat setUserId={setUserId} handleOpen={handleOpen} selectedDisputeId={selectedDisputeId} setUserType={setUserType} isOpen={isOpen} setIsOpen={setIsOpen} userType={userType} setIsConfirmed={setIsConfirmed} />
            }





        </main>
    );
};

export default Disputed;
