import { useState, useEffect } from 'react'
import './home_1.css'
function Home() {


  const [user_Data, setUser_data] = useState({

    user_id: 0,
    user_name: '',
    user_old: '',
    user_gender: ''

  })

  const [Add_user, setAdd_user] = useState([])

  const [option_gender, setOption_gender] = useState([

    {
      label: 1,
      value: 'ชาย'

    },
    {
      label: 2,
      value: 'หญิง'

    },
    {
      label: 3,
      value: 'คต.'

    }

  ])

  const [errorMessage, setErrorMessage] = useState([])
  const [openModalError, setOpenModalError] = useState(false)
  useEffect(() => {

    console.log('Add_user =', Add_user)
  }, [Add_user])

  function AddUser(user_AddData) {
    let error = []
    if (user_AddData.user_name.trim() == '') {
      error.push('กระุณากรอกชื่อ')
    }
    //หาชื่อซ้ำ
    let find_DuplicateName = Add_user.filter((item) => item.user_name == user_AddData.user_name.trim())
    console.log('find_DuplicateName =', find_DuplicateName)
    if (find_DuplicateName.length > 0) {
      error.push('ชื่อซ้ำโว้ยยย')
    }
    if (error.length > 0) {
      setErrorMessage(error)
      setOpenModalError(true)
      return;
    }
    setAdd_user((prev) => [
      ...prev,
      {
        user_id: user_AddData.user_id + 1,
        user_name: user_AddData.user_name,
        user_old: user_AddData.user_old,
        user_gender: user_AddData.user_gender
      }
    ])
  }


  const [table_2, setTable_2] = useState([])

  function tranfrom(id) {

    let find_indexToDelte = Add_user.findIndex(item => item.user_id == id)

    console.log('find_indexToDelte =', find_indexToDelte)

    if (find_indexToDelte > -1) {

      let tranfrom_data = [...Add_user]  // copy array

      tranfrom_data.splice(find_indexToDelte, 1)  // ลบออก

      setTable_2(tranfrom_data)  // ส่ง array ที่เหลือเข้า setTable_2
    }




  }

  return (<>
    <div style={{ border: "1px solid red", width: '100%', height: "100%", padding: '10px', display: "flex", flexDirection: 'column', gap: '12px' }}>
      <div style={{ width: '100%', display: "flex", alignItems: "center", flexDirection: 'column', gap: '6px' }}>
        <div style={{ width: '20%', display: 'flex', padding: '6px', border: '1px solid black' }}>
          ชื่อ : <input
            value={user_Data.user_name}
            placeholder='กรอกชื่อ'
            style={{
              width: "50%",
              marginLeft: '5px'
            }}
            onChange={(e) => {
              setUser_data((prev) => ({

                ...prev,
                user_name: e.target.value

              }))
            }}
          >

          </input>
        </div>
        <div style={{ width: '20%', display: 'flex', padding: '6px', border: '1px solid black' }}>
          อายุ : <input
            value={user_Data.user_old}
            placeholder='อายุ'
            style={{
              width: "50%",
              marginLeft: '5px'
            }}
            onChange={(e) => {
              setUser_data((prev) => ({

                ...prev,
                user_old: e.target.value

              }))
            }}
          >  </input>
        </div>
        <div style={{ width: '20%', display: 'flex', padding: '6px', border: '1px solid black' }}>
          เพศ :
          <select
            value={user_Data.user_gender}
            style={{
              width: "60%",
              marginLeft: '5px'
            }}
            onChange={(e) => {
              setUser_data((prev) => ({
                ...prev,
                user_gender: e.target.value
              }))
            }}
          >
            {option_gender.map((item) => (
              <option key={item.value} value={item.value}
                style={{ width: "100%" }}
              >
                {item.value}
              </option>
            ))}
          </select>
        </div>
        <div style={{ padding: '8px', fontSize: '12px', border: '1px solid black', borderRadius: '8px', background: 'blue', color: 'white' }}
          onClick={() => {
            AddUser(user_Data)
          }}
        >
          Add
        </div>


      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '20px', flexDirection: 'column' }}>
        <div className='rainbow-text' style={{fontSize:'24px'}}>ตารางที่ 1</div>
        <div style={{ display: "flex", width: '100%', padding: '6px', border: '1px solid black' }}>
          <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
            ชื่อ
          </div>
          <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
            อายุ
          </div>
          <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
            เพศ
          </div>
          <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>

            mgt
          </div>

        </div>
        <div style={{overflowY:"auto",maxHeight:'500px',width:"100%"}}>
        {Add_user.map((item) => {

          return (<>
            <div style={{ display: "flex", width: '100%', padding: '6px', border: '1px solid black' }}>
              <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
                {item.user_name}
              </div>

              <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
                {item.user_old}
              </div>

              <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black' }}>
                {item.user_gender}
              </div>

              <div style={{ width: '25%', padding: '8px', display: 'flex', justifyContent: 'center', borderRight: '1px solid black', gap: '8px' }}>
                <div style={{ border: '1px solid red', padding: '8px', cursor: 'pointer' }}> ปุ่มลบ</div>
                <div style={{ border: '1px solid blue', padding: '8px', cursor: 'pointer' }}
                  onClick={() => {

                    tranfrom(item.user_id)

                  }}
                > tranfrom</div>

              </div>



            </div>
          </>)
        })}
           </div>
      </div>




      <div style={{ display: openModalError ? '' : 'none', width: '100%', position: 'fixed', height: '100%', zIndex: 2, background: 'rgba(0, 0, 0, 0.6)', border: '1px solid red' }}
        onClick={() => { setOpenModalError(false) }}
      >
        <div style={{ position: 'fixed', left: '40%', top: '35%', border: '2px solid blue', height: '20%', width: '20%', background: 'rgba(0, 0, 0, 0.6)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', justifyContent: 'center', height: '100%' }}>
            <div style={{ color: "white" }}>
              เเจ้งเตือน

            </div>

            {errorMessage.map((item) => {

              return (<>
                <div style={{ color: "white" }}>


                  {item}


                </div>

              </>)
            })}

            <div style={{ padding: "8px", color: "white" }}
              onClick={() => {
                setOpenModalError(false)
              }}

            > ok </div>
          </div>

        </div>
      </div>
    </div>



  </>);
}

export default Home;